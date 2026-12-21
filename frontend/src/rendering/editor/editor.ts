import { LitElement, type TemplateResult, css, html } from 'lit';
import { property, state } from 'lit/decorators.js';

import * as EditorLocalize from './localize';
import * as Schema from './schema';
import * as Config from '../../config/config';
import * as Constants from '../../config/constants';
import type * as Types from '../../config/types';

export const EDITOR_VERSION = Constants.VERSION.CURRENT;

export class HaArrCardEditor extends LitElement {
  static override styles = css`
    :host {
      display: block;
    }
  `;

  @property({ attribute: false }) hass?: Types.Hass;
  @state() private _config: Record<string, unknown> = {};

  public setConfig(config: Record<string, unknown>): void {
    this._config = { ...config };
  }

  protected override render(): TemplateResult {
    const strings = EditorLocalize.getEditorTranslations(
      Config.toValidString(this._config.language),
      this.hass?.locale,
    );

    return html`<ha-form
      .hass=${this.hass}
      .data=${Schema.formData(this._config)}
      .schema=${Schema.SCHEMA}
      .computeLabel=${(schema: Schema.SelectorSchema) => EditorLocalize.label(strings, schema.name)}
      .computeHelper=${(schema: Schema.SelectorSchema) =>
        EditorLocalize.helper(strings, schema.name)}
      @value-changed=${this._onValueChanged}
    ></ha-form>`;
  }

  private _onValueChanged(event: CustomEvent<{ value: Record<string, unknown> }>): void {
    event.stopPropagation();
    const config = Schema.configFromForm(this._config, event.detail.value);
    this._config = config;
    this.dispatchEvent(
      new CustomEvent('config-changed', { detail: { config }, bubbles: true, composed: true }),
    );
  }
}
