import * as Config from '../../config/config';
import * as Constants from '../../config/constants';
import * as Localize from '../../translations/localize';

export interface SelectorSchema {
  name: string;
  required?: boolean;
  selector:
    | { entity: { filter: { integration: string; domain: string } } }
    | { number: { min: number; max: number; mode: 'box'; unit_of_measurement?: string } }
    | { boolean: Record<string, never> }
    | { ui_color: { default_color: string } }
    | { language: { languages: string[]; native_name: boolean } };
}

export interface GridSchema {
  type: 'grid';
  name: '';
  schema: ReadonlyArray<SelectorSchema>;
}

export type FormSchema = SelectorSchema | GridSchema;

export const SCHEMA: ReadonlyArray<FormSchema> = [
  {
    name: 'entity',
    required: true,
    selector: {
      entity: {
        filter: { integration: Constants.CARD.PLATFORM, domain: Constants.CARD.SENSOR_DOMAIN },
      },
    },
  },
  {
    type: 'grid',
    name: '',
    schema: [
      { name: 'show_movies', selector: { boolean: {} } },
      {
        name: 'movies_count',
        selector: {
          number: { min: Constants.LIMITS.COUNT_MIN, max: Constants.LIMITS.COUNT_MAX, mode: 'box' },
        },
      },
      { name: 'show_series', selector: { boolean: {} } },
      {
        name: 'series_count',
        selector: {
          number: { min: Constants.LIMITS.COUNT_MIN, max: Constants.LIMITS.COUNT_MAX, mode: 'box' },
        },
      },
    ],
  },
  {
    name: 'slide_duration',
    selector: {
      number: {
        min: Constants.LIMITS.SLIDE_DURATION_MIN,
        max: Constants.LIMITS.SLIDE_DURATION_MAX,
        mode: 'box',
        unit_of_measurement: 's',
      },
    },
  },
  {
    type: 'grid',
    name: '',
    schema: [
      { name: 'show_overview', selector: { boolean: {} } },
      { name: 'show_progress', selector: { boolean: {} } },
      { name: 'random_order', selector: { boolean: {} } },
      { name: 'hide_watched', selector: { boolean: {} } },
      { name: 'interactive', selector: { boolean: {} } },
    ],
  },
  {
    name: 'accent_color',
    selector: { ui_color: { default_color: Config.DEFAULT_CONFIG.accent_color } },
  },
  {
    name: 'language',
    selector: {
      language: { languages: Object.keys(Localize.TRANSLATIONS), native_name: true },
    },
  },
];

export function formData(config: Record<string, unknown>): Record<string, unknown> {
  const defaults: Record<string, unknown> = {};
  for (const key of Config.OPTIONAL_KEYS) defaults[key] = Config.DEFAULT_CONFIG[key];
  return { ...defaults, ...config };
}

export function configFromForm(
  config: Record<string, unknown>,
  value: Record<string, unknown>,
): Record<string, unknown> {
  const next: Record<string, unknown> = { ...config, ...value };

  for (const key of Config.OPTIONAL_KEYS) {
    if (next[key] === Config.DEFAULT_CONFIG[key]) delete next[key];
  }
  for (const key of Object.keys(next)) {
    if (next[key] === undefined || next[key] === '') delete next[key];
  }

  return next;
}
