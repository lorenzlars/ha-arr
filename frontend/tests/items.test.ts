import { describe, expect, it } from 'vitest';

import { buildEpisode, buildHass, buildItem } from './fixtures';
import type * as Types from '../src/config/types';
import * as Helpers from '../src/utils/helpers';
import * as Items from '../src/utils/items';

describe('the card picks the items it shows', () => {
  const items = [
    buildItem({ id: 'M1', name: 'M1' }),
    buildEpisode({ id: 'S1', name: 'S1' }),
    buildItem({ id: 'M2', name: 'M2' }),
    buildEpisode({ id: 'S2', name: 'S2' }),
    buildItem({ id: 'M3', name: 'M3' }),
  ];
  const shuffled = ['S2', 'M2', 'M3', 'S1', 'M1'].map((name) =>
    items.find((item) => item.name === name)!,
  );
  const both: Items.Selection = {
    show_movies: true,
    movies_count: 10,
    show_series: true,
    series_count: 10,
    random_order: false,
    hide_watched: false,
  };

  function names(list: ReadonlyArray<Types.Item>): string[] {
    return list.map((item) => item.name);
  }

  it('mixes movies and series newest first while random order is off', () => {
    expect(names(Items.visibleItems(items, shuffled, both))).toEqual([
      'M1',
      'S1',
      'M2',
      'S2',
      'M3',
    ]);
  });

  it('takes the newest of each kind up to its own number', () => {
    const selection = { ...both, movies_count: 2, series_count: 1 };
    expect(names(Items.visibleItems(items, shuffled, selection))).toEqual(['M1', 'S1', 'M2']);
  });

  it('leaves out a kind that is switched off', () => {
    expect(names(Items.visibleItems(items, shuffled, { ...both, show_series: false }))).toEqual([
      'M1',
      'M2',
      'M3',
    ]);
    expect(names(Items.visibleItems(items, shuffled, { ...both, show_movies: false }))).toEqual([
      'S1',
      'S2',
    ]);
  });

  it('shows nothing when both kinds are switched off', () => {
    const selection = { ...both, show_movies: false, show_series: false };
    expect(Items.visibleItems(items, shuffled, selection)).toEqual([]);
  });

  it('leaves out watched items before counting each kind, and only when asked to', () => {
    const watched = items.map((item) =>
      item.name === 'M1' || item.name === 'S1' ? { ...item, played: true } : item,
    );
    const selection = { ...both, movies_count: 1, series_count: 1 };

    expect(names(Items.visibleItems(watched, watched, selection))).toEqual(['M1', 'S1']);
    expect(
      names(Items.visibleItems(watched, watched, { ...selection, hide_watched: true })),
    ).toEqual(['M2', 'S2']);
  });

  describe('and shows one episode per series', () => {
    const episodes = [
      buildEpisode({ id: 'A3', name: 'A3', series_id: 'A', played: true }),
      buildItem({ id: 'M1', name: 'M1' }),
      buildEpisode({ id: 'A2', name: 'A2', series_id: 'A' }),
      buildEpisode({ id: 'B2', name: 'B2', series_id: 'B', played: true }),
      buildEpisode({ id: 'A1', name: 'A1', series_id: 'A' }),
      buildEpisode({ id: 'B1', name: 'B1', series_id: 'B', played: true }),
      buildEpisode({ id: 'C1', name: 'C1', series_id: 'C' }),
    ];

    it('takes the newest episode, watched or not, while watched items are shown', () => {
      expect(names(Items.visibleItems(episodes, episodes, both))).toEqual(['A3', 'M1', 'B2', 'C1']);
    });

    it('moves on to the newest unwatched episode and drops fully watched series', () => {
      expect(
        names(Items.visibleItems(episodes, episodes, { ...both, hide_watched: true })),
      ).toEqual(['M1', 'A2', 'C1']);
    });

    it('counts series instead of episodes', () => {
      const selection = { ...both, series_count: 2 };
      expect(names(Items.visibleItems(episodes, episodes, selection))).toEqual(['A3', 'M1', 'B2']);
      expect(
        names(Items.visibleItems(episodes, episodes, { ...selection, hide_watched: true })),
      ).toEqual(['M1', 'A2', 'C1']);
    });

    it('keeps episodes without a series id apart, as an older integration sends them', () => {
      const older = Items.parseItemsResponse({
        items: episodes.map((item) => ({ ...item, series_id: undefined })),
      });
      expect(names(Items.visibleItems(older, older, both))).toEqual(names(episodes));
    });
  });

  it('shuffles exactly the chosen items of both kinds together', () => {
    const selection = { ...both, movies_count: 2, series_count: 1, random_order: true };
    expect(names(Items.visibleItems(items, shuffled, selection))).toEqual(['M2', 'S1', 'M1']);
    expect(
      names(Items.visibleItems(items, shuffled, { ...both, movies_count: 1, random_order: true })),
    ).toEqual(['S2', 'S1', 'M1']);
  });
});

describe('the websocket answer is checked item by item', () => {
  it('accepts a complete item unchanged', () => {
    const item = buildItem();
    expect(Items.parseItemsResponse({ items: [item] })).toEqual([item]);
  });

  it('drops an item without id, name, type, kind or a readable date and keeps its neighbours', () => {
    const items = Items.parseItemsResponse({
      items: [
        buildItem({ id: 'a' }),
        { ...buildItem({ id: 'b' }), id: 42 },
        { ...buildItem({ id: 'c' }), name: '' },
        { ...buildItem({ id: 'd' }), type: null },
        { ...buildItem({ id: 'e' }), date_added: 'yesterday' },
        { ...buildItem({ id: 'g' }), kind: 'music' },
        'not an item',
        buildItem({ id: 'f' }),
      ],
    });

    expect(items.map((item) => item.id)).toEqual(['a', 'f']);
  });

  it('turns unusable optional fields into empty values instead of dropping the item', () => {
    const [item] = Items.parseItemsResponse({
      items: [
        {
          ...buildItem(),
          year: '2016',
          season_number: -1,
          runtime_minutes: 0,
          genres: ['Drama', 3, '  '],
          overview: '',
          poster_url: 7,
          played: 'yes',
        },
      ],
    });

    expect(item).toMatchObject({
      year: null,
      season_number: null,
      runtime_minutes: null,
      genres: ['Drama'],
      overview: null,
      poster_url: null,
      played: false,
    });
  });

  it('keeps the signed poster URL exactly as sent', () => {
    const url = '/api/ha_arr/poster/1?authSig=eyJ.a-b_c%3D';
    const [item] = Items.parseItemsResponse({ items: [buildItem({ poster_url: url })] });
    expect(item.poster_url).toBe(url);
  });

  it('refuses an answer that holds no list of items', () => {
    expect(() => Items.parseItemsResponse({ result: [] })).toThrow(Items.InvalidResponseError);
    expect(() => Items.parseItemsResponse(null)).toThrow(Items.InvalidResponseError);
  });

  it('asks the integration for the configured sensor', async () => {
    const messages: unknown[] = [];
    const hass = buildHass({
      callWS: <T>(message: unknown) => {
        messages.push(message);
        return Promise.resolve({ items: [buildItem()] } as T);
      },
    });

    await expect(Items.fetchItems(hass, 'sensor.jellyfin_recently_added')).resolves.toHaveLength(1);
    expect(messages).toEqual([
      { type: 'ha_arr/items', entity_id: 'sensor.jellyfin_recently_added' },
    ]);
  });
});

describe('a failed request is named for the user', () => {
  it('reads not_found as a sensor that does not belong to HA Arr', () => {
    expect(Items.describeFailure({ code: 'not_found', message: 'Unknown entity' })).toEqual({
      failure: 'notFound',
      detail: 'Unknown entity',
    });
  });

  it('reads an unknown command as an integration that is not loaded', () => {
    expect(
      Items.describeFailure({ code: 'unknown_command', message: 'Unknown command.' }).failure,
    ).toBe('notLoaded');
  });

  it('tells a timeout and a malformed answer apart from other errors', () => {
    expect(Items.describeFailure(new Helpers.TimeoutError('late')).failure).toBe('timeout');
    expect(Items.describeFailure(new Items.InvalidResponseError('bad')).failure).toBe(
      'invalidResponse',
    );
    expect(Items.describeFailure(new Error('socket closed'))).toEqual({
      failure: 'failed',
      detail: 'socket closed',
    });
  });
});
