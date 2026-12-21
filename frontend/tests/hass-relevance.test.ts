import { describe, expect, it } from 'vitest';

import { buildHass } from './fixtures';
import * as HassRelevance from '../src/utils/hass-relevance';

const ENTITY = 'sensor.jellyfin_recently_added';

function withState(hass: ReturnType<typeof buildHass>, state: string) {
  return buildHass({
    ...hass,
    states: { ...hass.states, [ENTITY]: { entity_id: ENTITY, state, attributes: {} } },
  });
}

describe('a Home Assistant update redraws the card only when the card shows it', () => {
  it('redraws for the first update', () => {
    expect(HassRelevance.hassChangeIsRelevant(undefined, buildHass(), ENTITY)).toBe(true);
  });

  it('skips an update that only changed other entities or the sensor value', () => {
    const before = buildHass();
    const after = withState(
      buildHass({
        states: {
          ...before.states,
          'light.kitchen': { entity_id: 'light.kitchen', state: 'on', attributes: {} },
        },
      }),
      '2026-12-21T09:00:00+00:00',
    );
    expect(HassRelevance.hassChangeIsRelevant(before, after, ENTITY)).toBe(false);
  });

  it('redraws when the language changes', () => {
    expect(
      HassRelevance.hassChangeIsRelevant(
        buildHass(),
        buildHass({ locale: { language: 'de' } }),
        ENTITY,
      ),
    ).toBe(true);
  });

  it('redraws when the sensor appears or disappears', () => {
    expect(HassRelevance.hassChangeIsRelevant(buildHass(), buildHass({ states: {} }), ENTITY)).toBe(
      true,
    );
  });
});

describe('a new sensor value triggers a refetch', () => {
  it('refetches on the first update that carries the sensor', () => {
    expect(HassRelevance.sensorStateChanged(undefined, buildHass(), ENTITY)).toBe(true);
  });

  it('refetches when the sensor value changes and not otherwise', () => {
    const before = buildHass();
    expect(HassRelevance.sensorStateChanged(before, withState(before, 'changed'), ENTITY)).toBe(
      true,
    );
    expect(HassRelevance.sensorStateChanged(before, buildHass(), ENTITY)).toBe(false);
  });

  it('does not refetch without a configured or existing sensor', () => {
    expect(HassRelevance.sensorStateChanged(undefined, buildHass(), '')).toBe(false);
    expect(HassRelevance.sensorStateChanged(undefined, buildHass({ states: {} }), ENTITY)).toBe(
      false,
    );
  });
});
