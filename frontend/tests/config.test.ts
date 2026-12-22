import { describe, expect, it } from 'vitest';

import { buildHass } from './fixtures';
import * as Config from '../src/config/config';

describe('the card configuration falls back to defaults for unusable values', () => {
  it('fills every option the user left out with its default', () => {
    expect(Config.mergeConfig({ type: 'custom:ha-arr-card', entity: 'sensor.a' })).toEqual({
      type: 'custom:ha-arr-card',
      entity: 'sensor.a',
      show_movies: true,
      movies_count: 10,
      show_series: true,
      series_count: 10,
      slide_duration: 12,
      show_overview: true,
      show_progress: true,
      accent_color: 'primary',
      random_order: false,
      hide_watched: false,
      interactive: false,
    });
  });

  it('keeps valid values, including numbers written as text in YAML', () => {
    const config = Config.mergeConfig({
      entity: ' sensor.a ',
      show_movies: false,
      movies_count: '30',
      series_count: 5,
      slide_duration: 4.5,
      show_overview: false,
      show_progress: false,
      accent_color: ' red ',
      random_order: true,
      hide_watched: true,
      interactive: true,
      language: 'de',
    });

    expect(config).toMatchObject({
      entity: 'sensor.a',
      show_movies: false,
      movies_count: 30,
      series_count: 5,
      slide_duration: 4.5,
      show_overview: false,
      show_progress: false,
      accent_color: 'red',
      random_order: true,
      hide_watched: true,
      interactive: true,
      language: 'de',
    });
  });

  it('replaces an out-of-range or wrongly typed value with its default without touching the others', () => {
    const config = Config.mergeConfig({
      entity: 'sensor.a',
      movies_count: 31,
      series_count: 0,
      show_series: 'no',
      slide_duration: 1,
      show_overview: 'yes',
      show_progress: 'yes',
      hide_watched: true,
      random_order: 'yes',
    });

    expect(config.movies_count).toBe(10);
    expect(config.series_count).toBe(10);
    expect(config.show_series).toBe(true);
    expect(config.slide_duration).toBe(12);
    expect(config.show_overview).toBe(true);
    expect(config.show_progress).toBe(true);
    expect(config.hide_watched).toBe(true);
    expect(config.random_order).toBe(false);
  });

  it('ignores the removed backdrop option without touching the others', () => {
    const config = Config.mergeConfig({ entity: 'sensor.a', backdrop: true, show_overview: false });

    expect(config).not.toHaveProperty('backdrop');
    expect(config.show_overview).toBe(false);
  });

  it('rejects a fractional number of items', () => {
    expect(Config.mergeConfig({ movies_count: 2.5 }).movies_count).toBe(10);
  });

  it('leaves the language out when it is empty', () => {
    expect(Config.mergeConfig({ language: '  ' })).not.toHaveProperty('language');
  });
});

describe('the card picker offers the card for HA Arr sensors only', () => {
  it('prefills the first HA Arr sensor in the stub configuration', () => {
    expect(Config.getStubConfig(buildHass())).toEqual({
      entity: 'sensor.jellyfin_recently_added',
    });
  });

  it('leaves the entity empty when no HA Arr sensor exists', () => {
    expect(Config.getStubConfig(buildHass({ entities: {} }))).toEqual({ entity: '' });
    expect(Config.getStubConfig(undefined)).toEqual({ entity: '' });
  });

  it('suggests the card for an HA Arr sensor', () => {
    expect(Config.getEntitySuggestion(buildHass(), 'sensor.jellyfin_recently_added')).toEqual({
      config: { type: 'custom:ha-arr-card-dev', entity: 'sensor.jellyfin_recently_added' },
    });
  });

  it('suggests nothing for a sensor of another integration', () => {
    expect(Config.getEntitySuggestion(buildHass(), 'sensor.outside_temperature')).toBeNull();
    expect(Config.getEntitySuggestion(undefined, 'sensor.jellyfin_recently_added')).toBeNull();
  });
});
