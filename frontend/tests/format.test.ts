import { describe, expect, it } from 'vitest';

import { buildEpisode, buildItem } from './fixtures';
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

  it('puts the episode code first, names the episode apart and uses the series as title', () => {
    const episode = buildEpisode();
    expect(Format.displayTitle(episode)).toBe('Northern Lights');
    expect(Format.episodeName(episode)).toBe('The Long Night');
    expect(Format.metaParts(episode, en)).toEqual([
      { kind: 'episode', text: 'S01E02' },
      { kind: 'year', text: '2026' },
      { kind: 'runtime', text: '52 min' },
    ]);
  });

  it('leaves out the year of an episode that has none', () => {
    expect(texts(Format.metaParts(buildEpisode({ year: null }), en))).toEqual(['S01E02', '52 min']);
  });

  it('writes only the episode number when the season is unknown', () => {
    expect(Format.episodeCode(buildEpisode({ season_number: null, episode_number: 7 }))).toBe(
      'E07',
    );
  });

  it('treats an episode without series like any other item', () => {
    const episode = buildEpisode({ series_name: null });
    expect(Format.displayTitle(episode)).toBe('The Long Night');
    expect(Format.episodeName(episode)).toBeUndefined();
    expect(texts(Format.metaParts(episode, en))).toEqual(['2026', '52 min']);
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
