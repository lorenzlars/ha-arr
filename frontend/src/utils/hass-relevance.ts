import type * as Types from '../config/types';

export function hassChangeIsRelevant(
  previous: Types.Hass | undefined,
  next: Types.Hass | undefined,
  entityId: string,
): boolean {
  if (!previous || !next) return previous !== next;
  if (previous.locale?.language !== next.locale?.language) return true;
  if (entityId === '') return false;
  return Boolean(previous.states[entityId]) !== Boolean(next.states[entityId]);
}

export function sensorStateChanged(
  previous: Types.Hass | undefined,
  next: Types.Hass | undefined,
  entityId: string,
): boolean {
  const current = entityId === '' ? undefined : next?.states[entityId];
  if (!current) return false;
  return previous?.states[entityId]?.state !== current.state;
}
