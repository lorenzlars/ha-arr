import * as Helpers from './helpers';
import * as Constants from '../config/constants';
import type * as Types from '../config/types';

function pad(value: number): string {
  return String(value).padStart(2, '0');
}

function isPartOfSeries(item: Types.Item): boolean {
  return item.kind === 'series' && item.series_name !== null;
}

export function displayTitle(item: Types.Item): string {
  return isPartOfSeries(item) && item.series_name !== null ? item.series_name : item.name;
}

export function episodeName(item: Types.Item): string | undefined {
  return isPartOfSeries(item) ? item.name : undefined;
}

export function episodeCode(item: Types.Item): string | undefined {
  if (item.episode_number === null) {
    return item.season_number === null ? undefined : `S${pad(item.season_number)}`;
  }
  if (item.season_number === null) return `E${pad(item.episode_number)}`;
  return `S${pad(item.season_number)}E${pad(item.episode_number)}`;
}

export function metaParts(item: Types.Item, translations: Types.Translations): Types.MetaPart[] {
  const episode: Array<[Types.MetaKind, string | undefined]> = isPartOfSeries(item)
    ? [['episode', episodeCode(item)]]
    : [];
  const genres = item.genres.slice(0, Constants.UI.MAX_GENRES).join(Constants.UI.GENRE_SEPARATOR);
  const candidates: Array<[Types.MetaKind, string | undefined]> = [
    ...episode,
    ['year', item.year === null ? undefined : String(item.year)],
    ['genres', genres],
    [
      'runtime',
      item.runtime_minutes === null
        ? undefined
        : Helpers.interpolate(translations.runtime, { minutes: item.runtime_minutes }),
    ],
    ['rating', item.official_rating ?? undefined],
  ];

  return candidates.flatMap(([kind, text]) => (text ? [{ kind, text }] : []));
}
