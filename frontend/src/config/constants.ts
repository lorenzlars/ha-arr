import type * as Types from './types';

export const VERSION = {
  CURRENT: 'vPLACEHOLDER',
};

export const CARD = {
  TYPE: 'ha-arr-card-dev',
  EDITOR_TYPE: 'ha-arr-card-dev-editor',
  NAME: 'HA Arr',
  DESCRIPTION: 'A poster carousel of what was recently added to Jellyfin.',
  DOCUMENTATION_URL: 'https://github.com/lorenzlars/ha-arr',
  PLATFORM: 'ha_arr',
  SENSOR_DOMAIN: 'sensor',
};

export const LOGGING = {
  CURRENT_LOG_LEVEL: 3,
  PREFIX: 'HA Arr',
};

export const LIMITS = {
  MAX_ITEMS_MIN: 1,
  MAX_ITEMS_MAX: 30,
  SLIDE_DURATION_MIN: 3,
  SLIDE_DURATION_MAX: 600,
};

export const TIMING = {
  REFRESH_INTERVAL_MS: 15 * 60 * 1000,
  RETRY_INITIAL_MS: 60 * 1000,
  FETCH_TIMEOUT_MS: 30 * 1000,
  CROSSFADE_MS: 320,
};

export const GESTURE = {
  SWIPE_THRESHOLD_PX: 40,
  TAP_TOLERANCE_PX: 10,
};

export const WEBSOCKET = {
  ITEMS_COMMAND: 'ha_arr/items',
  ERROR_NOT_FOUND: 'not_found',
  ERROR_UNKNOWN_COMMAND: 'unknown_command',
};

export const UI = {
  GENRE_SEPARATOR: ', ',
  MAX_GENRES: 3,
  EPISODE_TYPE: 'Episode',
};

export const META_ICONS: Record<Types.MetaKind, string> = {
  episode: 'mdi:television-play',
  year: 'mdi:calendar-blank',
  genres: 'mdi:drama-masks',
  runtime: 'mdi:clock-outline',
  rating: 'mdi:shield-account-outline',
};

export const THEME_COLORS: ReadonlyArray<string> = [
  'primary',
  'accent',
  'red',
  'pink',
  'purple',
  'deep-purple',
  'indigo',
  'blue',
  'light-blue',
  'cyan',
  'teal',
  'green',
  'light-green',
  'lime',
  'yellow',
  'amber',
  'orange',
  'deep-orange',
  'brown',
  'light-grey',
  'grey',
  'dark-grey',
  'blue-grey',
  'black',
  'white',
  'primary-text',
  'secondary-text',
  'disabled',
];

export const GRID: {
  columns: number;
  rows: number;
  min_columns: number;
  min_rows: number;
} = {
  columns: 12,
  rows: 6,
  min_columns: 6,
  min_rows: 4,
};

export const CARD_SIZE = 8;
