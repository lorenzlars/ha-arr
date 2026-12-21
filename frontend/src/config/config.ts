import * as Constants from './constants';
import type * as Types from './types';
import * as Helpers from '../utils/helpers';
import * as Logger from '../utils/logger';

export const DEFAULT_CONFIG: Types.Config = {
  type: `custom:${Constants.CARD.TYPE}`,
  entity: '',
  max_items: 10,
  slide_duration: 12,
  show_overview: true,
  backdrop: false,
  accent_color: 'primary',
  random_order: false,
};

export const OPTIONAL_KEYS = [
  'max_items',
  'slide_duration',
  'show_overview',
  'backdrop',
  'accent_color',
  'random_order',
] as const;

export function toValidNumber(
  value: unknown,
  minimum: number,
  maximum: number,
): number | undefined {
  const number =
    typeof value === 'number'
      ? value
      : typeof value === 'string' && value.trim() !== ''
        ? Number(value)
        : Number.NaN;

  if (!Number.isFinite(number) || number < minimum || number > maximum) return undefined;
  return number;
}

export function toValidInteger(
  value: unknown,
  minimum: number,
  maximum: number,
): number | undefined {
  const number = toValidNumber(value, minimum, maximum);
  return number !== undefined && Number.isInteger(number) ? number : undefined;
}

export function toValidBoolean(value: unknown): boolean | undefined {
  return typeof value === 'boolean' ? value : undefined;
}

export function toValidString(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim();
  return trimmed === '' ? undefined : trimmed;
}

function checked<T>(
  raw: Record<string, unknown>,
  key: string,
  valid: T | undefined,
  fallback: T,
): T {
  if (valid !== undefined) return valid;
  if (raw[key] !== undefined) {
    Logger.warn(
      `Ignoring ${key}: ${JSON.stringify(raw[key])} is not a valid value, using ${JSON.stringify(fallback)} instead.`,
    );
  }
  return fallback;
}

export function mergeConfig(raw: Record<string, unknown>): Types.Config {
  const language = toValidString(raw.language);

  return {
    type: toValidString(raw.type) ?? DEFAULT_CONFIG.type,
    entity: toValidString(raw.entity) ?? '',
    max_items: checked(
      raw,
      'max_items',
      toValidInteger(raw.max_items, Constants.LIMITS.MAX_ITEMS_MIN, Constants.LIMITS.MAX_ITEMS_MAX),
      DEFAULT_CONFIG.max_items,
    ),
    slide_duration: checked(
      raw,
      'slide_duration',
      toValidNumber(
        raw.slide_duration,
        Constants.LIMITS.SLIDE_DURATION_MIN,
        Constants.LIMITS.SLIDE_DURATION_MAX,
      ),
      DEFAULT_CONFIG.slide_duration,
    ),
    show_overview: checked(
      raw,
      'show_overview',
      toValidBoolean(raw.show_overview),
      DEFAULT_CONFIG.show_overview,
    ),
    backdrop: checked(raw, 'backdrop', toValidBoolean(raw.backdrop), DEFAULT_CONFIG.backdrop),
    accent_color: checked(
      raw,
      'accent_color',
      toValidString(raw.accent_color),
      DEFAULT_CONFIG.accent_color,
    ),
    random_order: checked(
      raw,
      'random_order',
      toValidBoolean(raw.random_order),
      DEFAULT_CONFIG.random_order,
    ),
    ...(language ? { language } : {}),
  };
}

function isCardSensor(entry: Types.HassEntityRegistryEntry | undefined): boolean {
  return (
    entry?.platform === Constants.CARD.PLATFORM &&
    entry.entity_id.split('.')[0] === Constants.CARD.SENSOR_DOMAIN
  );
}

export function findSensor(hass: unknown): string | undefined {
  const entities = Helpers.isRecord(hass) && Helpers.isRecord(hass.entities) ? hass.entities : {};
  const entries = Object.keys(entities).map((key) => entities[key]);

  for (const entry of entries) {
    if (Helpers.isRecord(entry) && typeof entry.entity_id === 'string') {
      const candidate = entry as unknown as Types.HassEntityRegistryEntry;
      if (isCardSensor(candidate)) return candidate.entity_id;
    }
  }
  return undefined;
}

export function getStubConfig(hass: unknown): Record<string, unknown> {
  return { entity: findSensor(hass) ?? '' };
}

export function getEntitySuggestion(
  hass: Types.Hass | null | undefined,
  entityId: string,
): Types.CustomCardSuggestion | null {
  if (typeof entityId !== 'string' || !isCardSensor(hass?.entities?.[entityId])) return null;

  return { config: { type: DEFAULT_CONFIG.type, entity: entityId } };
}
