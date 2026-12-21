import { describe, expect, it } from 'vitest';

import { buildHass, buildItem } from './fixtures';
import * as Helpers from '../src/utils/helpers';
import * as Items from '../src/utils/items';

describe('the websocket answer is checked item by item', () => {
  it('accepts a complete item unchanged', () => {
    const item = buildItem();
    expect(Items.parseItemsResponse({ items: [item] })).toEqual([item]);
  });

  it('drops an item without id, name, type or a readable date and keeps its neighbours', () => {
    const items = Items.parseItemsResponse({
      items: [
        buildItem({ id: 'a' }),
        { ...buildItem({ id: 'b' }), id: 42 },
        { ...buildItem({ id: 'c' }), name: '' },
        { ...buildItem({ id: 'd' }), type: null },
        { ...buildItem({ id: 'e' }), date_added: 'yesterday' },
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
