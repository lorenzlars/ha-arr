export interface Config {
  type: string;
  entity: string;
  show_movies: boolean;
  movies_count: number;
  show_series: boolean;
  series_count: number;
  slide_duration: number;
  show_overview: boolean;
  show_progress: boolean;
  accent_color: string;
  random_order: boolean;
  hide_watched: boolean;
  interactive: boolean;
  language?: string;
}

export type Kind = 'movie' | 'series';

export interface Item {
  id: string;
  name: string;
  type: string;
  kind: Kind;
  series_id: string | null;
  series_name: string | null;
  season_number: number | null;
  episode_number: number | null;
  year: number | null;
  genres: string[];
  runtime_minutes: number | null;
  official_rating: string | null;
  overview: string | null;
  date_added: string;
  poster_url: string | null;
  played: boolean;
}

export type MetaKind = 'episode' | 'year' | 'genres' | 'runtime' | 'rating';

export interface MetaPart {
  kind: MetaKind;
  text: string;
}

export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, unknown>;
}

export interface HassEntityRegistryEntry {
  entity_id: string;
  platform?: string;
}

export interface HassMessage {
  type: string;
  [key: string]: unknown;
}

export interface Hass {
  states: Record<string, HassEntity>;
  entities?: Record<string, HassEntityRegistryEntry>;
  locale?: { language: string };
  callWS: <T>(message: HassMessage) => Promise<T>;
}

export interface CustomCardSuggestion {
  label?: string;
  config: Record<string, unknown>;
}

export interface CustomCard {
  type: string;
  name: string;
  preview: boolean;
  description: string;
  documentationURL?: string;
  getEntitySuggestion?: (hass: Hass, entityId: string) => CustomCardSuggestion | null;
}

export interface GridOptions {
  columns?: number | 'full';
  rows?: number | 'auto';
  min_columns?: number;
  min_rows?: number;
  max_columns?: number;
  max_rows?: number;
}

export interface Point {
  x: number;
  y: number;
}

export type Zone = 'previous' | 'pause' | 'next';

export type Action = Zone;

export type Failure = 'notFound' | 'notLoaded' | 'timeout' | 'invalidResponse' | 'failed';

export interface Translations {
  available: string;
  carousel: string;
  empty: string;
  entityMissing: string;
  failed: string;
  invalidResponse: string;
  loading: string;
  next: string;
  noEntity: string;
  notFound: string;
  notLoaded: string;
  pause: string;
  paused: string;
  previous: string;
  resume: string;
  runtime: string;
  timeout: string;
}

export interface EditorTranslations {
  accentColorHelper: string;
  accentColorLabel: string;
  entityHelper: string;
  entityLabel: string;
  hideWatchedHelper: string;
  hideWatchedLabel: string;
  interactiveHelper: string;
  interactiveLabel: string;
  languageHelper: string;
  languageLabel: string;
  moviesCountHelper: string;
  moviesCountLabel: string;
  randomOrderHelper: string;
  randomOrderLabel: string;
  seriesCountHelper: string;
  seriesCountLabel: string;
  showMoviesHelper: string;
  showMoviesLabel: string;
  showOverviewHelper: string;
  showOverviewLabel: string;
  showProgressHelper: string;
  showProgressLabel: string;
  showSeriesHelper: string;
  showSeriesLabel: string;
  slideDurationHelper: string;
  slideDurationLabel: string;
}
