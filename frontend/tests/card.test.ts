import { afterEach, describe, expect, it, vi } from 'vitest';

import { buildEpisode, buildHass, buildItem } from './fixtures';
import * as Constants from '../src/config/constants';
import type * as Types from '../src/config/types';
import { HaArrCard } from '../src/ha-arr-card';

const ENTITY = 'sensor.jellyfin_recently_added';

function hassAnswering(answer: () => Promise<unknown>, overrides: Partial<Types.Hass> = {}) {
  const callWS = vi.fn(() => answer());
  return { hass: buildHass({ callWS: callWS as Types.Hass['callWS'], ...overrides }), callWS };
}

async function settle(card: HaArrCard): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 0));
  await card.updateComplete;
}

function configure(card: HaArrCard, config: Record<string, unknown>): void {
  card.setConfig({ type: 'custom:ha-arr-card-dev', entity: ENTITY, ...config });
}

async function mount(hass: Types.Hass, config: Record<string, unknown> = {}): Promise<HaArrCard> {
  const card = new HaArrCard();
  configure(card, config);
  card.hass = hass;
  document.body.appendChild(card);
  await settle(card);
  return card;
}

function text(card: HaArrCard, selector: string): string | undefined {
  return card.shadowRoot?.querySelector(selector)?.textContent?.replace(/\s+/g, ' ').trim();
}

function badges(card: HaArrCard): Array<[string | null | undefined, string | undefined]> {
  const parts = [...(card.shadowRoot?.querySelectorAll('.slide.entering .meta-part') ?? [])];
  return parts.map((part) => [
    part.querySelector('ha-icon')?.getAttribute('icon'),
    part.textContent?.trim(),
  ]);
}

function press(card: HaArrCard, key: string): void {
  card.shadowRoot
    ?.querySelector('.carousel')
    ?.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
}

async function slides(card: HaArrCard, count: number): Promise<string[]> {
  const order: string[] = [];
  for (let step = 0; step < count; step++) {
    order.push(text(card, '.slide.entering .title') ?? '');
    press(card, 'ArrowRight');
    await card.updateComplete;
  }
  return order;
}

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
  document.body.innerHTML = '';
});

describe('the card shows the newest items as a carousel', () => {
  it('starts with the newest item', async () => {
    const { hass } = hassAnswering(() => Promise.resolve({ items: [buildItem(), buildEpisode()] }));
    const card = await mount(hass);

    expect(text(card, '.slide.entering .title')).toBe('Arrival');
  });

  it('shows every detail as a badge with its own decorative icon', async () => {
    const { hass } = hassAnswering(() => Promise.resolve({ items: [buildItem()] }));
    const card = await mount(hass);

    expect(badges(card)).toEqual([
      ['mdi:calendar-blank', '2016'],
      ['mdi:clock-outline', '116 min'],
      ['mdi:shield-account-outline', 'FSK-12'],
      ['mdi:drama-masks', 'Drama'],
      ['mdi:drama-masks', 'Science Fiction'],
    ]);
    const parts = [...(card.shadowRoot?.querySelectorAll('.slide.entering .meta-part') ?? [])];
    expect(parts.map((part) => part.getAttribute('data-kind'))).toEqual([
      'year',
      'runtime',
      'rating',
      'genres',
      'genres',
    ]);
    const icons = [
      ...(card.shadowRoot?.querySelectorAll('.slide.entering .meta-part ha-icon') ?? []),
    ];
    expect(icons.map((icon) => icon.getAttribute('aria-hidden'))).toEqual([
      'true',
      'true',
      'true',
      'true',
      'true',
    ]);
    expect(card.shadowRoot?.querySelector('.slide.entering .episode-name')).toBeNull();
  });

  it('names the episode under the series title and shows its code as a badge', async () => {
    const { hass } = hassAnswering(() => Promise.resolve({ items: [buildEpisode()] }));
    const card = await mount(hass);

    expect(text(card, '.slide.entering .title')).toBe('Northern Lights');
    expect(text(card, '.slide.entering .episode-name')).toBe('The Long Night');
    expect(badges(card)).toEqual([
      ['mdi:television-play', 'S01E02'],
      ['mdi:calendar-blank', '2026'],
      ['mdi:clock-outline', '52 min'],
    ]);
  });

  it('says in a footer with the Jellyfin logo that the items are now available', async () => {
    const { hass } = hassAnswering(() => Promise.resolve({ items: [buildItem()] }));
    const card = await mount(hass);

    expect(text(card, '.footer')).toBe('Now available');
    expect(card.shadowRoot?.querySelector('.footer .jellyfin-logo')).not.toBeNull();
    expect(card.shadowRoot?.querySelector('.added')).toBeNull();
  });

  it('writes the footer in German for a German Home Assistant', async () => {
    const { hass } = hassAnswering(() => Promise.resolve({ items: [buildItem()] }), {
      locale: { language: 'de' },
    });
    const card = await mount(hass);

    expect(text(card, '.footer')).toBe('Jetzt verfügbar');
  });

  it('lets the old slide fade out completely before the new one fades in', async () => {
    const { hass } = hassAnswering(() => Promise.resolve({ items: [buildItem(), buildEpisode()] }));
    const card = await mount(hass, { interactive: true });
    vi.useFakeTimers();

    press(card, 'ArrowRight');
    await card.updateComplete;
    const leaving = card.shadowRoot?.querySelector('.slide.leaving');
    expect(leaving?.nextElementSibling?.matches('.slide.entering')).toBe(true);

    vi.advanceTimersByTime(Constants.TIMING.CROSSFADE_MS);
    await card.updateComplete;
    expect(card.shadowRoot?.querySelector('.slide.leaving')).not.toBeNull();

    vi.advanceTimersByTime(Constants.TIMING.CROSSFADE_MS);
    await card.updateComplete;
    expect(card.shadowRoot?.querySelector('.slide.leaving')).toBeNull();
    expect(text(card, '.slide.entering .title')).toBe('Northern Lights');
  });

  it('moves on with the arrow keys and pauses with space', async () => {
    const { hass } = hassAnswering(() => Promise.resolve({ items: [buildItem(), buildEpisode()] }));
    const card = await mount(hass, { interactive: true });

    press(card, 'ArrowRight');
    await card.updateComplete;
    expect(text(card, '.slide.entering .title')).toBe('Northern Lights');

    press(card, ' ');
    await card.updateComplete;
    expect(text(card, '.paused-pill')).toBe('Paused');
    expect(card.shadowRoot?.querySelector('.progress-bar.paused')).not.toBeNull();
  });

  it('ignores keys, taps and swipes unless interaction is allowed', async () => {
    const { hass } = hassAnswering(() => Promise.resolve({ items: [buildItem(), buildEpisode()] }));
    const card = await mount(hass);

    press(card, 'ArrowRight');
    press(card, ' ');
    await card.updateComplete;

    expect(text(card, '.slide.entering .title')).toBe('Arrival');
    expect(card.shadowRoot?.querySelector('.paused-pill')).toBeNull();
    expect(card.shadowRoot?.querySelector('.carousel')?.hasAttribute('tabindex')).toBe(false);
    expect(card.shadowRoot?.querySelector('.controls')).toBeNull();
    expect(card.shadowRoot?.querySelector('.progress')).not.toBeNull();
  });

  it('can be focused and offers the tap zones when interaction is allowed', async () => {
    const { hass } = hassAnswering(() => Promise.resolve({ items: [buildItem(), buildEpisode()] }));
    const card = await mount(hass, { interactive: true });

    expect(card.shadowRoot?.querySelector('.carousel')?.getAttribute('tabindex')).toBe('0');
    expect(card.shadowRoot?.querySelectorAll('.controls button')).toHaveLength(3);
  });

  it('resumes a paused card when interaction is switched off', async () => {
    const { hass } = hassAnswering(() => Promise.resolve({ items: [buildItem(), buildEpisode()] }));
    const card = await mount(hass, { interactive: true });
    press(card, ' ');
    await card.updateComplete;

    configure(card, {});
    await card.updateComplete;

    expect(card.shadowRoot?.querySelector('.paused-pill')).toBeNull();
    expect(card.shadowRoot?.querySelector('.progress-bar.paused')).toBeNull();
  });

  it('shows no more items than configured', async () => {
    const { hass } = hassAnswering(() =>
      Promise.resolve({ items: [buildItem({ id: 'a' }), buildItem({ id: 'b' })] }),
    );
    const card = await mount(hass, { movies_count: 1 });

    expect(card.shadowRoot?.querySelector('.progress')).toBeNull();
    expect(card.shadowRoot?.querySelectorAll('.slide')).toHaveLength(1);
  });

  it('shows the title in place of a poster that fails to load', async () => {
    const { hass } = hassAnswering(() => Promise.resolve({ items: [buildItem()] }));
    const card = await mount(hass);

    card.shadowRoot?.querySelector('img.poster')?.dispatchEvent(new Event('error'));
    await card.updateComplete;

    expect(card.shadowRoot?.querySelector('img.poster')).toBeNull();
    expect(text(card, '.placeholder')).toBe('Arrival');
  });

  it('colors the card with the primary theme color unless another color is configured', async () => {
    const { hass } = hassAnswering(() => Promise.resolve({ items: [buildItem()] }));
    const card = await mount(hass);
    const accent = () =>
      card.shadowRoot
        ?.querySelector<HTMLElement>('ha-card')
        ?.style.getPropertyValue('--ha-arr-accent');

    expect(accent()).toBe('var(--primary-color)');

    card.setConfig({ type: 'custom:ha-arr-card-dev', entity: ENTITY, accent_color: 'deep-orange' });
    await card.updateComplete;
    expect(accent()).toBe('var(--deep-orange-color)');

    card.setConfig({ type: 'custom:ha-arr-card-dev', entity: ENTITY, accent_color: '#ff00aa' });
    await card.updateComplete;
    expect(accent()).toBe('#ff00aa');
  });

  it('shows the progress bar unless it is switched off', async () => {
    const { hass } = hassAnswering(() => Promise.resolve({ items: [buildItem(), buildEpisode()] }));
    const card = await mount(hass);
    expect(card.shadowRoot?.querySelector('.progress-bar')).not.toBeNull();

    configure(card, { show_progress: false });
    await card.updateComplete;
    expect(card.shadowRoot?.querySelector('.progress')).toBeNull();
  });

  it('moves on by itself without the progress bar', async () => {
    const { hass } = hassAnswering(() => Promise.resolve({ items: [buildItem(), buildEpisode()] }));
    vi.useFakeTimers();
    const card = new HaArrCard();
    configure(card, { show_progress: false, slide_duration: 3 });
    card.hass = hass;
    document.body.appendChild(card);
    await vi.advanceTimersByTimeAsync(0);
    await card.updateComplete;
    expect(text(card, '.slide.entering .title')).toBe('Arrival');

    await vi.advanceTimersByTimeAsync(3000);
    await card.updateComplete;
    expect(text(card, '.slide.entering .title')).toBe('Northern Lights');
  });

  it('still loads with the removed backdrop option in its configuration', async () => {
    const { hass } = hassAnswering(() => Promise.resolve({ items: [buildItem()] }));
    const card = await mount(hass, { backdrop: true });

    expect(text(card, '.slide.entering .title')).toBe('Arrival');
  });
});

describe('the card explains what is missing', () => {
  it('asks for a sensor when none is configured', async () => {
    const { hass } = hassAnswering(() => Promise.resolve({ items: [] }));
    const card = await mount(hass, { entity: '' });

    expect(text(card, '.notice-message')).toBe('Pick the HA Arr sensor in the card editor.');
  });

  it('names a sensor that does not belong to HA Arr', async () => {
    const { hass } = hassAnswering(() =>
      Promise.reject({ code: 'not_found', message: 'Unknown entity' }),
    );
    const card = await mount(hass);

    expect(text(card, '.notice.error .notice-message')).toBe(
      `${ENTITY} is not an HA Arr sensor. Pick the sensor of the HA Arr integration in the card editor.`,
    );
  });

  it('says so in German when nothing was added yet', async () => {
    const { hass } = hassAnswering(() => Promise.resolve({ items: [] }), {
      locale: { language: 'de' },
    });
    const card = await mount(hass);

    expect(text(card, '.notice-message')).toBe('In Jellyfin wurde noch nichts hinzugefügt.');
  });
});

describe('the card reacts to Home Assistant updates only where it must', () => {
  it('neither redraws nor refetches when another entity changes', async () => {
    const { hass, callWS } = hassAnswering(() => Promise.resolve({ items: [buildItem()] }));
    const card = await mount(hass);
    const render = vi.spyOn(card as unknown as { render: () => unknown }, 'render');

    card.hass = buildHass({
      ...hass,
      states: {
        ...hass.states,
        'light.kitchen': { entity_id: 'light.kitchen', state: 'on', attributes: {} },
      },
    });
    await settle(card);

    expect(render).not.toHaveBeenCalled();
    expect(callWS).toHaveBeenCalledTimes(1);
  });

  it('refetches when the sensor reports a new item', async () => {
    const { hass, callWS } = hassAnswering(() => Promise.resolve({ items: [buildItem()] }));
    const card = await mount(hass);

    card.hass = buildHass({
      ...hass,
      states: {
        [ENTITY]: { entity_id: ENTITY, state: '2026-12-21T10:00:00+00:00', attributes: {} },
      },
    });
    await settle(card);

    expect(callWS).toHaveBeenCalledTimes(2);
  });
});

describe('the card shows the items in random order when asked to', () => {
  const items = ['A', 'B', 'C', 'D'].map((name) => buildItem({ id: name, name }));

  function reload(hass: Types.Hass): Types.Hass {
    return buildHass({
      ...hass,
      states: {
        [ENTITY]: { entity_id: ENTITY, state: '2026-12-21T10:00:00+00:00', attributes: {} },
      },
    });
  }

  it('keeps the shuffled order across redraws and slide changes until the next load', async () => {
    const random = vi.spyOn(Math, 'random').mockReturnValue(0);
    const { hass, callWS } = hassAnswering(() => Promise.resolve({ items }));
    const card = await mount(hass, { random_order: true, movies_count: 3, interactive: true });
    random.mockReturnValue(0.99);

    expect(await slides(card, 3)).toEqual(['B', 'C', 'A']);
    card.requestUpdate();
    await card.updateComplete;
    expect(await slides(card, 3)).toEqual(['B', 'C', 'A']);

    press(card, 'ArrowRight');
    await card.updateComplete;
    card.hass = reload(hass);
    await settle(card);

    expect(callWS).toHaveBeenCalledTimes(2);
    expect(text(card, '.slide.entering .title')).toBe('C');
    expect(await slides(card, 3)).toEqual(['C', 'A', 'B']);
  });

  it('applies a toggled option or a new number of items without loading again', async () => {
    vi.spyOn(Math, 'random').mockReturnValue(0);
    const { hass, callWS } = hassAnswering(() => Promise.resolve({ items }));
    const card = await mount(hass, { movies_count: 3, interactive: true });
    press(card, 'ArrowRight');
    await card.updateComplete;

    configure(card, { movies_count: 3, random_order: true, interactive: true });
    await card.updateComplete;
    expect(text(card, '.slide.entering .title')).toBe('B');
    expect(await slides(card, 3)).toEqual(['B', 'C', 'A']);

    configure(card, { movies_count: 4, random_order: true, interactive: true });
    await card.updateComplete;
    expect(text(card, '.slide.entering .title')).toBe('B');
    expect(await slides(card, 4)).toEqual(['B', 'C', 'D', 'A']);

    configure(card, { movies_count: 4, interactive: true });
    await card.updateComplete;
    expect(text(card, '.slide.entering .title')).toBe('B');
    expect(await slides(card, 4)).toEqual(['B', 'C', 'D', 'A']);

    expect(callWS).toHaveBeenCalledTimes(1);
  });
});
