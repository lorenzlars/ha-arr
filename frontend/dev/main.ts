import * as Mdi from '@mdi/js';
import { LitElement, type TemplateResult, css, html, render } from 'lit';
import { property } from 'lit/decorators.js';

import * as Constants from '../src/config/constants';
import type * as Types from '../src/config/types';
import { HaArrCard } from '../src/ha-arr-card';
import { buildEpisode, buildHass, buildItem, buildSeason } from '../tests/fixtures';

const ICON_PATHS = Mdi as unknown as Record<string, string | undefined>;

class HaIconStub extends LitElement {
  static override styles = css`
    :host {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      position: relative;
      vertical-align: middle;
      fill: var(--icon-primary-color, currentcolor);
      width: var(--mdc-icon-size, 24px);
      height: var(--mdc-icon-size, 24px);
    }

    svg {
      display: block;
      width: 100%;
      height: 100%;
      pointer-events: none;
    }
  `;

  @property() icon = '';

  protected override render(): TemplateResult {
    const name = this.icon
      .replace(/^mdi:/, 'mdi-')
      .replace(/-(\w)/g, (_match, letter: string) => letter.toUpperCase());

    return html`<svg viewBox="0 0 24 24" aria-hidden="true">
      <path d=${ICON_PATHS[name] ?? ''}></path>
    </svg>`;
  }
}

class HaCardStub extends LitElement {
  static override styles = css`
    :host {
      display: block;
      position: relative;
      box-sizing: border-box;
      background: var(--ha-card-background, var(--card-background-color, #fff));
      box-shadow: var(--ha-card-box-shadow, none);
      border-radius: var(--ha-card-border-radius, 12px);
      border: var(--ha-card-border-width, 1px) solid
        var(--ha-card-border-color, var(--divider-color, #e0e0e0));
      color: var(--primary-text-color);
      transition: all 0.3s ease-out;
    }
  `;

  protected override render(): TemplateResult {
    return html`<slot></slot>`;
  }
}

customElements.define('ha-icon', HaIconStub);
customElements.define('ha-card', HaCardStub);

function poster(label: string, hue: number): string {
  const markup =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 600">' +
    '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
    `<stop offset="0" stop-color="hsl(${hue} 65% 50%)"/>` +
    `<stop offset="1" stop-color="hsl(${(hue + 50) % 360} 70% 14%)"/>` +
    '</linearGradient></defs>' +
    '<rect width="400" height="600" fill="url(#g)"/>' +
    '<circle cx="200" cy="250" r="110" fill="rgba(255,255,255,0.14)"/>' +
    `<text x="200" y="530" fill="#fff" font-family="sans-serif" font-size="34" font-weight="700" text-anchor="middle">${label}</text>` +
    '</svg>';

  return `data:image/svg+xml,${encodeURIComponent(markup)}`;
}

const MOVIES: Types.Item[] = [
  buildItem({ poster_url: poster('Arrival', 205), played: true }),
  buildItem({
    id: 'movie-2',
    name: 'The Cartographer of Forgotten Coastlines and Other Unlikely Journeys',
    year: 2025,
    genres: ['Adventure', 'Drama', 'Mystery', 'Romance'],
    runtime_minutes: 148,
    official_rating: 'FSK-16',
    overview:
      'An aging mapmaker sets out to chart the last unmapped stretch of coast before the sea ' +
      'takes it, and finds that every village along the way remembers the shoreline differently.',
    poster_url: poster('Cartographer', 25),
  }),
  buildItem({
    id: 'movie-3',
    name: 'Tidewater',
    year: 2024,
    genres: ['Thriller'],
    runtime_minutes: 94,
    official_rating: null,
    overview: null,
    poster_url: poster('Tidewater', 160),
  }),
];

const EPISODES: Types.Item[] = [
  buildEpisode({
    overview: 'Snow cuts the station off from the mainland while the generator starts to fail.',
    poster_url: poster('Northern Lights', 275),
    played: true,
  }),
  buildEpisode({
    id: 'episode-2',
    name: 'A Quiet Arrangement Between Old Friends',
    series_name: 'The Harbour Office',
    season_number: 3,
    episode_number: 11,
    year: 2025,
    genres: ['Comedy'],
    runtime_minutes: 24,
    official_rating: 'FSK-6',
    overview: 'Margit and Ole settle a twenty-year-old dispute over a parking space.',
    poster_url: poster('Harbour Office', 100),
  }),
  buildSeason({
    overview: 'The first winter at the research station, told over eight episodes.',
    poster_url: poster('Northern Lights', 275),
  }),
  buildEpisode({
    id: 'series-1',
    name: 'Quiet Harbour',
    type: 'Series',
    series_name: null,
    season_number: null,
    episode_number: null,
    year: 2023,
    genres: ['Crime', 'Drama'],
    runtime_minutes: null,
    official_rating: 'FSK-16',
    overview: 'A detective returns to the island she left as a teenager.',
    poster_url: poster('Quiet Harbour', 330),
  }),
];

const ITEMS: Record<string, Types.Item[]> = {
  'sensor.demo_movies': MOVIES,
  'sensor.demo_episodes': EPISODES,
  'sensor.demo_mixed': [
    MOVIES[0],
    EPISODES[0],
    MOVIES[1],
    EPISODES[2],
    EPISODES[1],
    MOVIES[2],
    EPISODES[3],
  ],
  'sensor.demo_single': [MOVIES[0]],
  'sensor.demo_no_posters': MOVIES.map((item) => ({ ...item, poster_url: null })),
  'sensor.demo_empty': [],
};

const FAILING = 'sensor.demo_failing';

const states: Record<string, Types.HassEntity> = {};
for (const entityId of [...Object.keys(ITEMS), FAILING]) {
  states[entityId] = { entity_id: entityId, state: '2026-12-21T08:30:00+00:00', attributes: {} };
}

const hass = buildHass({
  states,
  callWS: <T>(message: Types.HassMessage): Promise<T> => {
    const items = typeof message.entity_id === 'string' ? ITEMS[message.entity_id] : undefined;
    if (message.type !== Constants.WEBSOCKET.ITEMS_COMMAND || !items) {
      return Promise.reject(new Error(`the demo has no answer for ${JSON.stringify(message)}`));
    }
    return Promise.resolve({ items } as T);
  },
});

interface Variant {
  title: string;
  config: Record<string, unknown>;
}

const VARIANTS: Variant[] = [
  { title: 'Movies', config: { entity: 'sensor.demo_movies' } },
  { title: 'Episodes, a season and a grouped series', config: { entity: 'sensor.demo_episodes' } },
  { title: 'Movies and series mixed', config: { entity: 'sensor.demo_mixed' } },
  { title: 'Movies only', config: { entity: 'sensor.demo_mixed', show_series: false } },
  { title: 'Series only', config: { entity: 'sensor.demo_mixed', show_movies: false } },
  {
    title: 'Hide watched (Arrival and The Long Night are watched)',
    config: { entity: 'sensor.demo_mixed', hide_watched: true },
  },
  {
    title: 'Both kinds off',
    config: { entity: 'sensor.demo_mixed', show_movies: false, show_series: false },
  },
  { title: 'Without overview', config: { entity: 'sensor.demo_mixed', show_overview: false } },
  {
    title: 'Without progress bar',
    config: { entity: 'sensor.demo_mixed', show_progress: false },
  },
  {
    title: 'Theme accent colour',
    config: { entity: 'sensor.demo_movies', accent_color: 'deep-orange' },
  },
  {
    title: 'Custom accent colour',
    config: { entity: 'sensor.demo_episodes', accent_color: '#e91e63' },
  },
  {
    title: 'Random order, fast slides, 2 movies and 1 series',
    config: {
      entity: 'sensor.demo_mixed',
      random_order: true,
      slide_duration: 3,
      movies_count: 2,
      series_count: 1,
    },
  },
  { title: 'Interactive', config: { entity: 'sensor.demo_mixed', interactive: true } },
  { title: 'German', config: { entity: 'sensor.demo_episodes', language: 'de' } },
  { title: 'Single item', config: { entity: 'sensor.demo_single' } },
  { title: 'Without posters', config: { entity: 'sensor.demo_no_posters' } },
  { title: 'Empty', config: { entity: 'sensor.demo_empty' } },
  { title: 'Loading fails', config: { entity: FAILING } },
  { title: 'Sensor missing', config: { entity: 'sensor.demo_missing' } },
];

interface Size {
  label: string;
  width: number;
  height?: number;
  layout?: string;
}

const SIZES: Size[] = [
  { label: 'Masonry, phone', width: 320 },
  { label: 'Masonry, desktop column', width: 440 },
  { label: 'Sections, 6 × 4', width: 236, height: 248, layout: 'grid' },
  { label: 'Sections, 12 × 6', width: 480, height: 376, layout: 'grid' },
  { label: 'Panel', width: 960, height: 540, layout: 'panel' },
];

function createCard(config: Record<string, unknown>, layout: string | undefined): HaArrCard {
  const card = new HaArrCard();
  card.setConfig({ type: `custom:${Constants.CARD.TYPE}`, ...config });
  card.hass = hass;
  if (layout) card.layout = layout;
  return card;
}

function toggleTheme(): void {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
}

function renderVariant(variant: Variant): TemplateResult {
  return html`<section>
    <h2>${variant.title}</h2>
    <code>${JSON.stringify(variant.config)}</code>
    <div class="sizes">
      ${SIZES.map(
        (size) =>
          html`<figure>
            <figcaption>
              ${size.label}, ${size.width}${size.height ? ` × ${size.height}` : ''} px
            </figcaption>
            <div
              style="width: ${size.width}px; height: ${size.height ? `${size.height}px` : 'auto'}"
            >
              ${createCard(variant.config, size.layout)}
            </div>
          </figure>`,
      )}
    </div>
  </section>`;
}

document.documentElement.dataset.theme = window.matchMedia('(prefers-color-scheme: dark)').matches
  ? 'dark'
  : 'light';

render(
  html`<header>
      <h1>HA Arr card preview</h1>
      <button type="button" @click=${toggleTheme}>Light / dark</button>
    </header>
    ${VARIANTS.map(renderVariant)}`,
  document.body,
);
