import type * as Types from '../src/config/types';

export const FROZEN_NOW = new Date('2026-12-21T12:00:00Z');

export function buildItem(overrides: Partial<Types.Item> = {}): Types.Item {
  return {
    id: 'movie-1',
    name: 'Arrival',
    type: 'Movie',
    series_name: null,
    season_number: null,
    episode_number: null,
    year: 2016,
    genres: ['Drama', 'Science Fiction'],
    runtime_minutes: 116,
    official_rating: 'FSK-12',
    overview: 'A linguist works with the military to communicate with alien lifeforms.',
    date_added: '2026-12-21T08:30:00Z',
    poster_url: '/api/ha_arr/poster/movie-1?authSig=abc',
    ...overrides,
  };
}

export function buildEpisode(overrides: Partial<Types.Item> = {}): Types.Item {
  return buildItem({
    id: 'episode-1',
    name: 'The Long Night',
    type: 'Episode',
    series_name: 'Northern Lights',
    season_number: 1,
    episode_number: 2,
    year: 2026,
    genres: [],
    runtime_minutes: 52,
    official_rating: null,
    ...overrides,
  });
}

export function buildHass(overrides: Partial<Types.Hass> = {}): Types.Hass {
  return {
    states: {
      'sensor.jellyfin_recently_added': {
        entity_id: 'sensor.jellyfin_recently_added',
        state: '2026-12-21T08:30:00+00:00',
        attributes: {},
      },
    },
    entities: {
      'sensor.jellyfin_recently_added': {
        entity_id: 'sensor.jellyfin_recently_added',
        platform: 'ha_arr',
      },
      'sensor.outside_temperature': {
        entity_id: 'sensor.outside_temperature',
        platform: 'met',
      },
    },
    locale: { language: 'en' },
    callWS: <T>() => Promise.resolve({ items: [] } as T),
    ...overrides,
  };
}
