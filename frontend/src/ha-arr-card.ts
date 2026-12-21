import { LitElement, type TemplateResult, html } from 'lit';
import { property, state } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { styleMap } from 'lit/directives/style-map.js';

import * as Config from './config/config';
import * as Constants from './config/constants';
import type * as Types from './config/types';
import * as Carousel from './interaction/carousel';
import type * as Editor from './rendering/editor/editor';
import * as Render from './rendering/render';
import * as Styles from './rendering/styles';
import * as Localize from './translations/localize';
import * as EditorLoader from './utils/editor-loader';
import * as HassRelevance from './utils/hass-relevance';
import * as Helpers from './utils/helpers';
import * as Items from './utils/items';
import * as Logger from './utils/logger';

declare global {
  interface Window {
    customCards?: Array<Types.CustomCard>;
  }

  interface HTMLElementTagNameMap {
    'ha-arr-card-dev': HaArrCard;
    'ha-arr-card-dev-editor': Editor.HaArrCardEditor;
  }
}

type Status =
  | { kind: 'idle' }
  | { kind: 'loading' }
  | { kind: 'ready' }
  | ({ kind: 'error' } & Items.FailureDescription);

interface GestureStart extends Types.Point {
  pointerId: number;
  zone: Types.Zone | undefined;
}

export class HaArrCard extends LitElement {
  static override styles = Styles.cardStyles;

  @property({ reflect: true }) layout?: string;

  @state() private _config: Types.Config = { ...Config.DEFAULT_CONFIG };
  @state() private _items: ReadonlyArray<Types.Item> = [];
  @state() private _shuffled: ReadonlyArray<Types.Item> = [];
  @state() private _status: Status = { kind: 'idle' };
  @state() private _index = 0;
  @state() private _leaving: Types.Item | null = null;
  @state() private _paused = false;
  @state() private _slideKey = 0;
  @state() private _failedPosters: ReadonlySet<string> = new Set();

  private _hass?: Types.Hass;
  private _requestId = 0;
  private _retryDelayMs = Constants.TIMING.RETRY_INITIAL_MS;
  private _loadTimer?: ReturnType<typeof setTimeout>;
  private _slideTimer?: ReturnType<typeof setTimeout>;
  private _crossfadeTimer?: ReturnType<typeof setTimeout>;
  private _slideStartedAt = 0;
  private _slideRemainingMs = 0;
  private _gestureStart?: GestureStart;

  static async getConfigElement(): Promise<HTMLElement> {
    if (!customElements.get(Constants.CARD.EDITOR_TYPE)) {
      try {
        const editor = (await import(
          EditorLoader.editorModuleUrl(import.meta.url)
        )) as typeof Editor;

        EditorLoader.adoptEditorComponent(editor, Constants.CARD.EDITOR_TYPE);
      } catch (error) {
        Logger.error(error, 'loading the editor file');

        throw new Error(
          'HA Arr: the card editor could not be loaded because one of its files is missing. ' +
            'Reinstalling HA Arr through the Marketplace restores it. The card itself is ' +
            `unaffected. (${Helpers.errorMessage(error)})`,
        );
      }
    }

    return document.createElement(Constants.CARD.EDITOR_TYPE);
  }

  static getStubConfig = Config.getStubConfig;

  public get hass(): Types.Hass | undefined {
    return this._hass;
  }

  public set hass(hass: Types.Hass | undefined) {
    const previous = this._hass;
    this._hass = hass;

    if (HassRelevance.sensorStateChanged(previous, hass, this._config.entity)) void this._load();
    if (HassRelevance.hassChangeIsRelevant(previous, hass, this._config.entity)) {
      this.requestUpdate('hass', previous);
    }
  }

  public setConfig(config: unknown): void {
    if (!Helpers.isRecord(config)) {
      throw new Error(
        'HA Arr: the card configuration must be a set of options, for example ' +
          '"entity: sensor.jellyfin_recently_added". Open the card editor to pick the sensor.',
      );
    }

    const previous = this._config;
    const previousVisible = this._visibleItems;
    this._config = Config.mergeConfig(config);

    if (this._config.entity !== previous.entity) {
      this._items = [];
      this._index = 0;
      this._leaving = null;
      this._status = { kind: 'idle' };
      this._stopSlide();
      void this._load();
    } else if (this._config.slide_duration !== previous.slide_duration) {
      this._restartSlide();
    } else if (
      this._config.max_items !== previous.max_items ||
      this._config.random_order !== previous.random_order
    ) {
      this._index = Carousel.indexAfterRefresh(previousVisible, this._index, this._visibleItems);
      this._restartSlide();
    }
  }

  public getCardSize(): number {
    return Constants.CARD_SIZE;
  }

  public getGridOptions(): Types.GridOptions {
    return { ...Constants.GRID };
  }

  public override connectedCallback(): void {
    super.connectedCallback();
    void this._load();
  }

  public override disconnectedCallback(): void {
    super.disconnectedCallback();
    this._requestId++;
    clearTimeout(this._loadTimer);
    clearTimeout(this._crossfadeTimer);
    this._leaving = null;
    this._stopSlide();
  }

  private get _visibleItems(): ReadonlyArray<Types.Item> {
    const newest = this._items.slice(0, this._config.max_items);
    if (!this._config.random_order) return newest;
    return this._shuffled.filter((item) => newest.includes(item));
  }

  private async _load(): Promise<void> {
    const hass = this._hass;
    const entity = this._config.entity;
    if (!this.isConnected || !hass || entity === '' || !hass.states[entity]) return;

    clearTimeout(this._loadTimer);
    const requestId = ++this._requestId;
    if (this._items.length === 0) this._status = { kind: 'loading' };

    try {
      const items = await Items.fetchItems(hass, entity);
      if (requestId !== this._requestId) return;

      this._applyItems(items);
      this._status = { kind: 'ready' };
      this._retryDelayMs = Constants.TIMING.RETRY_INITIAL_MS;
      this._loadTimer = setTimeout(() => void this._load(), Constants.TIMING.REFRESH_INTERVAL_MS);
    } catch (error) {
      if (requestId !== this._requestId) return;

      Logger.error(error, `loading the items of ${entity}`);
      this._status = { kind: 'error', ...Items.describeFailure(error) };
      this._loadTimer = setTimeout(() => void this._load(), this._retryDelayMs);
      this._retryDelayMs = Math.min(this._retryDelayMs * 2, Constants.TIMING.REFRESH_INTERVAL_MS);
    }
  }

  private _applyItems(items: ReadonlyArray<Types.Item>): void {
    const previousVisible = this._visibleItems;
    this._items = items;
    this._shuffled = Helpers.shuffle(items);
    const nextVisible = this._visibleItems;
    const index = Carousel.indexAfterRefresh(previousVisible, this._index, nextVisible);

    if (previousVisible[this._index]?.id !== nextVisible[index]?.id) {
      this._index = index;
      this._slideKey++;
      this._restartSlide();
      return;
    }

    this._index = index;
    if (this._slideTimer === undefined) this._restartSlide();
  }

  private _restartSlide(): void {
    this._startSlide(this._config.slide_duration * 1000);
  }

  private _startSlide(durationMs: number): void {
    this._stopSlide();
    if (this._paused || this._visibleItems.length < 2 || !this.isConnected) return;

    this._slideStartedAt = Date.now();
    this._slideRemainingMs = durationMs;
    this._slideTimer = setTimeout(() => this._go(1), durationMs);
  }

  private _stopSlide(): void {
    clearTimeout(this._slideTimer);
    this._slideTimer = undefined;
  }

  private _go(delta: number): void {
    const items = this._visibleItems;
    if (items.length < 2) return;

    clearTimeout(this._crossfadeTimer);
    this._leaving = items[this._index] ?? null;
    this._index = Carousel.step(this._index, delta, items.length);
    this._slideKey++;
    this._crossfadeTimer = setTimeout(() => {
      this._leaving = null;
    }, Constants.TIMING.CROSSFADE_MS * 2);
    this._restartSlide();
  }

  private _togglePause(): void {
    if (this._paused) {
      this._paused = false;
      this._startSlide(this._slideRemainingMs);
      return;
    }

    this._slideRemainingMs = Carousel.remainingMs(
      this._slideRemainingMs,
      this._slideStartedAt,
      Date.now(),
    );
    this._paused = true;
    this._stopSlide();
  }

  private _perform(action: Types.Action | undefined): void {
    if (action === 'previous') this._go(-1);
    else if (action === 'next') this._go(1);
    else if (action === 'pause') this._togglePause();
  }

  private _onKeyDown = (event: KeyboardEvent): void => {
    const action = Carousel.keyAction(event.key);
    if (!action) return;
    if (action === 'pause' && event.target instanceof HTMLButtonElement) return;

    event.preventDefault();
    this._perform(action);
  };

  private _onPointerDown = (event: PointerEvent): void => {
    if (event.button !== 0) return;

    const target = event.target instanceof HTMLElement ? event.target : undefined;
    this._gestureStart = {
      x: event.clientX,
      y: event.clientY,
      pointerId: event.pointerId,
      zone: Carousel.toZone(target?.dataset.zone),
    };
    (event.currentTarget as HTMLElement | null)?.setPointerCapture?.(event.pointerId);
  };

  private _onPointerUp = (event: PointerEvent): void => {
    const start = this._gestureStart;
    this._gestureStart = undefined;
    if (!start || start.pointerId !== event.pointerId) return;

    const gesture = Carousel.classifyGesture(start, { x: event.clientX, y: event.clientY });
    this._perform(Carousel.gestureAction(gesture, start.zone));
  };

  private _onPointerCancel = (): void => {
    this._gestureStart = undefined;
  };

  private _onZoneClick = (zone: Types.Zone, event: MouseEvent): void => {
    if (event.detail === 0) this._perform(zone);
  };

  private _onPosterError = (id: string): void => {
    if (this._failedPosters.has(id)) return;
    Logger.warn(`The poster of item ${id} could not be loaded; showing its title instead.`);
    this._failedPosters = new Set([...this._failedPosters, id]);
  };

  private _renderContent(translations: Types.Translations, language: string): TemplateResult {
    const entity = this._config.entity;
    if (entity === '') return Render.renderNotice(translations.noEntity);

    if (this._hass && !this._hass.states[entity]) {
      return Render.renderNotice(Helpers.interpolate(translations.entityMissing, { entity }), true);
    }

    const items = this._visibleItems;
    if (items.length > 0) {
      return Render.renderCarousel(
        {
          items,
          index: Math.min(this._index, items.length - 1),
          leaving: this._leaving,
          slideKey: this._slideKey,
          paused: this._paused,
          showOverview: this._config.show_overview,
          backdrop: this._config.backdrop,
          failedPosters: this._failedPosters,
          translations,
          language,
          now: new Date(),
        },
        {
          onPosterError: this._onPosterError,
          onKeyDown: this._onKeyDown,
          onPointerDown: this._onPointerDown,
          onPointerUp: this._onPointerUp,
          onPointerCancel: this._onPointerCancel,
          onZoneClick: this._onZoneClick,
        },
      );
    }

    if (this._status.kind === 'error') {
      return Render.renderNotice(
        Helpers.interpolate(translations[this._status.failure], {
          entity,
          detail: this._status.detail,
        }),
        true,
      );
    }

    if (this._status.kind === 'ready') return Render.renderNotice(translations.empty);

    return Render.renderNotice(translations.loading);
  }

  protected override render(): TemplateResult {
    const language = Localize.getEffectiveLanguage(this._config.language, this._hass?.locale);
    const translations = Localize.getTranslations(language);

    return html`<ha-card
      class=${classMap({ backdrop: this._config.backdrop })}
      style=${styleMap(Styles.customProperties(this._config))}
    >
      ${this._renderContent(translations, language)}
    </ha-card>`;
  }
}

if (!customElements.get(Constants.CARD.TYPE)) {
  customElements.define(Constants.CARD.TYPE, HaArrCard);
  Logger.printVersionBanner(Constants.VERSION.CURRENT);
}

window.customCards = window.customCards || [];
if (!window.customCards.some((card) => card.type === Constants.CARD.TYPE)) {
  window.customCards.push({
    type: Constants.CARD.TYPE,
    name: Constants.CARD.NAME,
    preview: true,
    description: Constants.CARD.DESCRIPTION,
    documentationURL: Constants.CARD.DOCUMENTATION_URL,
    getEntitySuggestion: Config.getEntitySuggestion,
  });
}
