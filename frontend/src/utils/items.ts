import * as Helpers from './helpers';
import * as Logger from './logger';
import * as Config from '../config/config';
import * as Constants from '../config/constants';
import type * as Types from '../config/types';

export class InvalidResponseError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'InvalidResponseError';
  }
}

export interface FailureDescription {
  failure: Types.Failure;
  detail: string;
}

const KINDS: ReadonlyArray<Types.Kind> = ['movie', 'series'];

export const SELECTION_KEYS = [
  'show_movies',
  'movies_count',
  'show_series',
  'series_count',
  'random_order',
  'hide_watched',
] as const;

export type Selection = Pick<Types.Config, (typeof SELECTION_KEYS)[number]>;

function newestOf(
  items: ReadonlyArray<Types.Item>,
  kind: Types.Kind,
  shown: boolean,
  count: number,
): Types.Item[] {
  return shown ? items.filter((item) => item.kind === kind).slice(0, count) : [];
}

function newestPerSeries(items: ReadonlyArray<Types.Item>): Types.Item[] {
  const seen = new Set<string>();
  return items.filter((item) => {
    const key = item.series_id ?? item.id;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export function visibleItems(
  items: ReadonlyArray<Types.Item>,
  shuffled: ReadonlyArray<Types.Item>,
  selection: Selection,
): ReadonlyArray<Types.Item> {
  const candidates = newestPerSeries(
    selection.hide_watched ? items.filter((item) => !item.played) : items,
  );
  const chosen = new Set([
    ...newestOf(candidates, 'movie', selection.show_movies, selection.movies_count),
    ...newestOf(candidates, 'series', selection.show_series, selection.series_count),
  ]);
  return (selection.random_order ? shuffled : items).filter((item) => chosen.has(item));
}

export async function fetchItems(hass: Types.Hass, entityId: string): Promise<Types.Item[]> {
  const response = await Helpers.withTimeout(
    hass.callWS<unknown>({ type: Constants.WEBSOCKET.ITEMS_COMMAND, entity_id: entityId }),
    Constants.TIMING.FETCH_TIMEOUT_MS,
    `HA Arr did not answer within ${Constants.TIMING.FETCH_TIMEOUT_MS / 1000} seconds`,
  );

  return parseItemsResponse(response);
}

export function parseItemsResponse(response: unknown): Types.Item[] {
  if (!Helpers.isRecord(response) || !Array.isArray(response.items)) {
    throw new InvalidResponseError('the answer of HA Arr holds no list of items');
  }

  const items: Types.Item[] = [];
  for (const value of response.items) {
    const item = toItem(value);
    if (item) items.push(item);
  }

  const dropped = response.items.length - items.length;
  if (dropped > 0) {
    Logger.warn(
      `Skipped ${dropped} of ${response.items.length} items from HA Arr that lack a usable id, name, type, kind or date_added.`,
    );
  }

  return items;
}

function toValidDate(value: unknown): string | undefined {
  const text = Config.toValidString(value);
  return text !== undefined && !Number.isNaN(Date.parse(text)) ? text : undefined;
}

function toGenres(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  const genres: string[] = [];
  for (const genre of value) {
    const text = Config.toValidString(genre);
    if (text !== undefined) genres.push(text);
  }
  return genres;
}

function toCount(value: unknown): number | null {
  return typeof value === 'number' ? (Config.toValidInteger(value, 0, Infinity) ?? null) : null;
}

function toPositiveCount(value: unknown): number | null {
  return typeof value === 'number' ? (Config.toValidInteger(value, 1, Infinity) ?? null) : null;
}

export function toItem(value: unknown): Types.Item | undefined {
  if (!Helpers.isRecord(value)) return undefined;

  const id = Config.toValidString(value.id);
  const name = Config.toValidString(value.name);
  const type = Config.toValidString(value.type);
  const kind = KINDS.find((candidate) => candidate === value.kind);
  const dateAdded = toValidDate(value.date_added);
  if (!id || !name || !type || !kind || !dateAdded) return undefined;

  return {
    id,
    name,
    type,
    kind,
    series_id: Config.toValidString(value.series_id) ?? null,
    series_name: Config.toValidString(value.series_name) ?? null,
    season_number: toCount(value.season_number),
    episode_number: toCount(value.episode_number),
    year: toPositiveCount(value.year),
    genres: toGenres(value.genres),
    runtime_minutes: toPositiveCount(value.runtime_minutes),
    official_rating: Config.toValidString(value.official_rating) ?? null,
    overview: Config.toValidString(value.overview) ?? null,
    date_added: dateAdded,
    poster_url: Config.toValidString(value.poster_url) ?? null,
    played: Config.toValidBoolean(value.played) ?? false,
  };
}

export function describeFailure(error: unknown): FailureDescription {
  const detail = Helpers.errorMessage(error);

  if (error instanceof Helpers.TimeoutError) return { failure: 'timeout', detail };
  if (error instanceof InvalidResponseError) return { failure: 'invalidResponse', detail };

  const code = Helpers.isRecord(error) ? error.code : undefined;
  if (code === Constants.WEBSOCKET.ERROR_NOT_FOUND) return { failure: 'notFound', detail };
  if (code === Constants.WEBSOCKET.ERROR_UNKNOWN_COMMAND) return { failure: 'notLoaded', detail };

  return { failure: 'failed', detail };
}
