import { describe, expect, it } from 'vitest';

import { FROZEN_NOW, buildEpisode, buildItem } from './fixtures';
import * as Localize from '../src/translations/localize';
import * as Format from '../src/utils/format';

const en = Localize.getTranslations('en');
const de = Localize.getTranslations('de');

function texts(parts: ReturnType<typeof Format.metaParts>): string[] {
  return parts.map((part) => part.text);
}

describe('the meta line lists what is known about an item', () => {
  it('lists year, genres, runtime and rating for a movie in English', () => {
    expect(Format.metaParts(buildItem(), en)).toEqual([
      { kind: 'year', text: '2016' },
      { kind: 'genres', text: 'Drama, Science Fiction' },
      { kind: 'runtime', text: '116 min' },
      { kind: 'rating', text: 'FSK-12' },
    ]);
  });

  it('writes the runtime the German way', () => {
    expect(texts(Format.metaParts(buildItem(), de))).toEqual([
      '2016',
      'Drama, Science Fiction',
      '116 Min.',
      'FSK-12',
    ]);
  });

  it('shows at most three genres and skips what is missing', () => {
    const item = buildItem({
      year: null,
      genres: ['A', 'B', 'C', 'D'],
      runtime_minutes: null,
      official_rating: null,
    });
    expect(Format.metaParts(item, en)).toEqual([{ kind: 'genres', text: 'A, B, C' }]);
  });

  it('puts the episode code and episode name first and uses the series as title', () => {
    const episode = buildEpisode();
    expect(Format.displayTitle(episode)).toBe('Northern Lights');
    expect(texts(Format.metaParts(episode, en))).toEqual([
      'S01E02',
      'The Long Night',
      '2026',
      '52 min',
    ]);
  });

  it('writes only the episode number when the season is unknown', () => {
    expect(Format.episodeCode(buildEpisode({ season_number: null, episode_number: 7 }))).toBe(
      'E07',
    );
  });

  it('treats an episode without series like any other item', () => {
    const episode = buildEpisode({ series_name: null });
    expect(Format.displayTitle(episode)).toBe('The Long Night');
    expect(texts(Format.metaParts(episode, en))).toEqual(['2026', '52 min']);
  });
});

describe('the added label names the day an item arrived', () => {
  it('says today and yesterday in English and German', () => {
    expect(Format.addedDayLabel('2026-12-21T00:10:00Z', FROZEN_NOW, 'en', en)).toBe('Today');
    expect(Format.addedDayLabel('2026-12-20T23:50:00Z', FROZEN_NOW, 'de', de)).toBe('Gestern');
  });

  it('writes older days with weekday and date like the pollux day labels', () => {
    expect(Format.addedDayLabel('2026-12-15T09:00:00Z', FROZEN_NOW, 'de', de)).toBe('Di 15.12.');
    expect(Format.addedDayLabel('2026-12-15T09:00:00Z', FROZEN_NOW, 'en', en)).toBe('Tue, Dec 15');
  });

  it('adds the year for a day in another year', () => {
    expect(Format.addedDayLabel('2025-11-03T09:00:00Z', FROZEN_NOW, 'de', de)).toBe(
      'Mo 03.11.2025',
    );
    expect(Format.addedDayLabel('2025-11-03T09:00:00Z', FROZEN_NOW, 'en', en)).toBe(
      'Mon, Nov 3, 2025',
    );
  });

  it('says today for a date slightly in the future', () => {
    expect(Format.addedDayLabel('2026-12-21T12:05:00Z', FROZEN_NOW, 'en', en)).toBe('Today');
  });
});

describe('the card language follows the configuration, then Home Assistant', () => {
  it('prefers the configured language', () => {
    expect(Localize.getEffectiveLanguage('de', { language: 'en' })).toBe('de');
  });

  it('falls back to the base of a regional Home Assistant language', () => {
    expect(Localize.getEffectiveLanguage(undefined, { language: 'de-CH' })).toBe('de');
  });

  it('falls back to English for a language without translation', () => {
    expect(Localize.getEffectiveLanguage('fr', { language: 'nl' })).toBe('en');
  });

  it('holds the same keys in every card language', () => {
    expect(Object.keys(de).sort()).toEqual(Object.keys(en).sort());
  });
});
