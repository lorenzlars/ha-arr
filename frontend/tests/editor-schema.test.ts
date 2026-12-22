import { describe, expect, it } from 'vitest';

import * as EditorLocalize from '../src/rendering/editor/localize';
import * as Schema from '../src/rendering/editor/schema';

function fieldNames(schema: ReadonlyArray<Schema.FormSchema>): string[] {
  const names: string[] = [];
  for (const node of schema)
    names.push(...('schema' in node ? fieldNames(node.schema) : [node.name]));
  return names;
}

describe('the visual editor offers every option', () => {
  it('lists each option of the card once', () => {
    expect(fieldNames(Schema.SCHEMA)).toEqual([
      'entity',
      'show_movies',
      'movies_count',
      'show_series',
      'series_count',
      'slide_duration',
      'show_overview',
      'show_progress',
      'random_order',
      'hide_watched',
      'interactive',
      'accent_color',
      'language',
    ]);
  });

  it('lets the user pick only sensors of HA Arr', () => {
    expect(Schema.SCHEMA[0]).toEqual({
      name: 'entity',
      required: true,
      selector: { entity: { filter: { integration: 'ha_arr', domain: 'sensor' } } },
    });
  });

  it('labels and explains every field in English and German', () => {
    for (const language of ['en', 'de']) {
      const strings = EditorLocalize.getEditorTranslations(language, undefined);
      for (const name of fieldNames(Schema.SCHEMA)) {
        expect(EditorLocalize.label(strings, name)).not.toBe(name);
        expect(EditorLocalize.helper(strings, name)).toBeTruthy();
      }
    }
  });
});

describe('the visual editor writes only what differs from the defaults', () => {
  it('shows the defaults for options the configuration leaves out', () => {
    expect(Schema.formData({ entity: 'sensor.a' })).toEqual({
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

  it('keeps a changed option and drops the untouched defaults', () => {
    const config = { type: 'custom:ha-arr-card', entity: 'sensor.a' };
    const value = { ...Schema.formData(config), show_progress: false };

    expect(Schema.configFromForm(config, value)).toEqual({
      type: 'custom:ha-arr-card',
      entity: 'sensor.a',
      show_progress: false,
    });
  });

  it('removes a cleared language', () => {
    const config = { type: 'custom:ha-arr-card', entity: 'sensor.a', language: 'de' };
    expect(Schema.configFromForm(config, { ...config, language: '' })).not.toHaveProperty(
      'language',
    );
  });

  it('keeps options of the YAML that the form does not know', () => {
    const config = { type: 'custom:ha-arr-card', entity: 'sensor.a', grid_options: { rows: 4 } };
    expect(Schema.configFromForm(config, Schema.formData(config))).toEqual(config);
  });
});
