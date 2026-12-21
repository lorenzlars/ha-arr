import { type TemplateResult, html, nothing } from 'lit';
import { keyed } from 'lit/directives/keyed.js';

import * as Constants from '../config/constants';
import type * as Types from '../config/types';
import * as Format from '../utils/format';

export interface CarouselView {
  items: ReadonlyArray<Types.Item>;
  index: number;
  leaving: Types.Item | null;
  slideKey: number;
  paused: boolean;
  showOverview: boolean;
  backdrop: boolean;
  failedPosters: ReadonlySet<string>;
  translations: Types.Translations;
  language: string;
  now: Date;
}

export interface CarouselHandlers {
  onPosterError: (id: string) => void;
  onKeyDown: (event: KeyboardEvent) => void;
  onPointerDown: (event: PointerEvent) => void;
  onPointerUp: (event: PointerEvent) => void;
  onPointerCancel: () => void;
  onZoneClick: (zone: Types.Zone, event: MouseEvent) => void;
}

function renderPoster(
  item: Types.Item,
  title: string,
  failed: boolean,
  onPosterError: (id: string) => void,
): TemplateResult {
  if (item.poster_url === null || failed) {
    return html`<div class="poster placeholder"><span>${title}</span></div>`;
  }

  return html`<img
    class="poster"
    src=${item.poster_url}
    alt=${title}
    @error=${() => onPosterError(item.id)}
  />`;
}

export function renderSlide(
  item: Types.Item,
  view: CarouselView,
  leaving: boolean,
  onPosterError: (id: string) => void,
): TemplateResult {
  const title = Format.displayTitle(item);
  const meta = Format.metaParts(item, view.translations);
  const failed = view.failedPosters.has(item.id);
  const showBackdrop = view.backdrop && item.poster_url !== null && !failed;

  return html`<div class="slide ${leaving ? 'leaving' : 'entering'}" aria-hidden=${leaving}>
    ${
      showBackdrop
        ? html`<img class="backdrop-image" src=${item.poster_url} alt="" aria-hidden="true" />`
        : nothing
    }
    <div class="stage">
      <div class="poster-frame">
        ${renderPoster(item, title, failed, onPosterError)}
        ${leaving || view.items.length < 2 ? nothing : renderStatus(view)}
      </div>
      <div class="info">
        <h2 class="title">${title}</h2>
        ${
          meta.length > 0
            ? html`<p class="meta">
                ${meta.map(
                  (part, index) =>
                    html`${
                        index > 0
                          ? html`<span class="meta-separator">${Constants.UI.SEPARATOR}</span>`
                          : ''
                      }<span class="meta-part ${part.kind}">${part.text}</span>`,
                )}
              </p>`
            : nothing
        }
        <p class="added">
          <span class="jellyfin-logo" aria-hidden="true"></span>
          <span class="visually-hidden">${view.translations.added}</span>
          <span
            >${Format.addedDayLabel(item.date_added, view.now, view.language, view.translations)}</span
          >
        </p>
        ${
          view.showOverview && item.overview !== null
            ? html`<p class="overview">${item.overview}</p>`
            : nothing
        }
      </div>
    </div>
  </div>`;
}

function renderControls(view: CarouselView, handlers: CarouselHandlers): TemplateResult {
  const t = view.translations;
  const zone = (name: Types.Zone, label: string) =>
    html`<button
      type="button"
      data-zone=${name}
      aria-label=${label}
      @click=${(event: MouseEvent) => handlers.onZoneClick(name, event)}
    ></button>`;

  return html`<div
    class="controls"
    @pointerdown=${handlers.onPointerDown}
    @pointerup=${handlers.onPointerUp}
    @pointercancel=${handlers.onPointerCancel}
  >
    ${zone('previous', t.previous)} ${zone('pause', view.paused ? t.resume : t.pause)}
    ${zone('next', t.next)}
  </div>`;
}

function renderStatus(view: CarouselView): TemplateResult {
  return html`<div class="status">
    ${
      view.paused
        ? html`<span class="paused-pill"
            ><span class="visually-hidden">${view.translations.paused}</span></span
          >`
        : nothing
    }
    <span class="counter">${view.index + 1} / ${view.items.length}</span>
  </div>`;
}

function renderProgress(view: CarouselView): TemplateResult {
  return html`<div class="progress" aria-hidden="true">
    ${keyed(view.slideKey, html`<div class="progress-bar ${view.paused ? 'paused' : ''}"></div>`)}
  </div>`;
}

function renderPreload(view: CarouselView): TemplateResult | typeof nothing {
  const next = view.items[(view.index + 1) % view.items.length];
  if (!next || next === view.items[view.index] || next.poster_url === null) return nothing;
  return html`<img class="preload" src=${next.poster_url} alt="" aria-hidden="true" />`;
}

export function renderCarousel(view: CarouselView, handlers: CarouselHandlers): TemplateResult {
  const current = view.items[view.index];
  const multiple = view.items.length > 1;

  return html`<div
    class="carousel"
    role="region"
    aria-roledescription="carousel"
    aria-label=${view.translations.carousel}
    tabindex="0"
    @keydown=${handlers.onKeyDown}
  >
    <div class="slides" aria-live=${view.paused || !multiple ? 'polite' : 'off'}>
      ${
        view.leaving && view.leaving !== current
          ? keyed(
              `leaving-${view.slideKey}`,
              renderSlide(view.leaving, view, true, handlers.onPosterError),
            )
          : nothing
      }
      ${keyed(
        `current-${view.slideKey}`,
        renderSlide(current, view, false, handlers.onPosterError),
      )}
    </div>
    ${
      multiple
        ? html`${renderProgress(view)}${renderControls(view, handlers)}${renderPreload(view)}`
        : nothing
    }
  </div>`;
}

export function renderNotice(message: string, error = false): TemplateResult {
  return html`<div class="notice ${error ? 'error' : ''}" role=${error ? 'alert' : 'status'}>
    <span class="notice-title">${Constants.CARD.NAME}</span>
    <p class="notice-message">${message}</p>
  </div>`;
}
