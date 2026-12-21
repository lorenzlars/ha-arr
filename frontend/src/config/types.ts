export interface Config {
  type: string;
  entity: string;
  max_items: number;
  slide_duration: number;
  show_overview: boolean;
  backdrop: boolean;
  accent_color: string;
  random_order: boolean;
  language?: string;
}

export interface Item {
  id: string;
  name: string;
  type: string;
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
}

export type MetaKind = 'episode' | 'episode-name' | 'year' | 'genres' | 'runtime' | 'rating';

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
  added: string;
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
  today: string;
  yesterday: string;
}

export interface EditorTranslations {
  accentColorHelper: string;
  accentColorLabel: string;
  backdropHelper: string;
  backdropLabel: string;
  entityHelper: string;
  entityLabel: string;
  languageHelper: string;
  languageLabel: string;
  maxItemsHelper: string;
  maxItemsLabel: string;
  randomOrderHelper: string;
  randomOrderLabel: string;
  showOverviewHelper: string;
  showOverviewLabel: string;
  slideDurationHelper: string;
  slideDurationLabel: string;
}
