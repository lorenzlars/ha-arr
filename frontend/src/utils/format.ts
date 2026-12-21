import * as Helpers from './helpers';
import * as Constants from '../config/constants';
import type * as Types from '../config/types';

const DAY_MS = 24 * 60 * 60 * 1000;

function pad(value: number): string {
  return String(value).padStart(2, '0');
}

function isEpisodeOfSeries(item: Types.Item): boolean {
  return item.type === Constants.UI.EPISODE_TYPE && item.series_name !== null;
}

export function displayTitle(item: Types.Item): string {
  return isEpisodeOfSeries(item) && item.series_name !== null ? item.series_name : item.name;
}

export function episodeCode(item: Types.Item): string | undefined {
  if (item.episode_number === null) return undefined;
  if (item.season_number === null) return `E${pad(item.episode_number)}`;
  return `S${pad(item.season_number)}E${pad(item.episode_number)}`;
}

export function metaParts(item: Types.Item, translations: Types.Translations): Types.MetaPart[] {
  const episode: Array<[Types.MetaKind, string | undefined]> = isEpisodeOfSeries(item)
    ? [
        ['episode', episodeCode(item)],
        ['episode-name', item.name],
      ]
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

export function calendarDaysBetween(earlier: Date, later: Date): number {
  const start = new Date(earlier.getFullYear(), earlier.getMonth(), earlier.getDate());
  const end = new Date(later.getFullYear(), later.getMonth(), later.getDate());
  return Math.round((end.getTime() - start.getTime()) / DAY_MS);
}

function formatDay(date: Date, now: Date, language: string): string {
  const withYear = date.getFullYear() !== now.getFullYear();

  if (language === 'de') {
    const weekday = new Intl.DateTimeFormat('de', { weekday: 'short' })
      .format(date)
      .replace(/\.$/, '');
    const day = `${pad(date.getDate())}.${pad(date.getMonth() + 1)}.`;
    return `${weekday} ${day}${withYear ? date.getFullYear() : ''}`;
  }

  return new Intl.DateTimeFormat(language, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    ...(withYear ? { year: 'numeric' as const } : {}),
  }).format(date);
}

export function addedDayLabel(
  dateAdded: string,
  now: Date,
  language: string,
  translations: Types.Translations,
): string {
  const added = new Date(dateAdded);
  const days = calendarDaysBetween(added, now);

  if (days <= 0) return translations.today;
  if (days === 1) return translations.yesterday;
  return formatDay(added, now, language);
}
