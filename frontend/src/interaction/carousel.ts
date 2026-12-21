import * as Constants from '../config/constants';
import type * as Types from '../config/types';

export type Gesture = 'previous' | 'next' | 'tap' | 'none';

const ZONES: ReadonlyArray<Types.Zone> = ['previous', 'pause', 'next'];

export function step(index: number, delta: number, length: number): number {
  if (length <= 0) return 0;
  return (((index + delta) % length) + length) % length;
}

export function toZone(value: string | undefined): Types.Zone | undefined {
  return ZONES.find((zone) => zone === value);
}

export function classifyGesture(start: Types.Point, end: Types.Point): Gesture {
  const dx = end.x - start.x;
  const dy = end.y - start.y;

  if (Math.abs(dx) >= Constants.GESTURE.SWIPE_THRESHOLD_PX && Math.abs(dx) > Math.abs(dy)) {
    return dx < 0 ? 'next' : 'previous';
  }

  if (
    Math.abs(dx) <= Constants.GESTURE.TAP_TOLERANCE_PX &&
    Math.abs(dy) <= Constants.GESTURE.TAP_TOLERANCE_PX
  ) {
    return 'tap';
  }

  return 'none';
}

export function gestureAction(
  gesture: Gesture,
  zone: Types.Zone | undefined,
): Types.Action | undefined {
  if (gesture === 'previous' || gesture === 'next') return gesture;
  if (gesture === 'tap') return zone;
  return undefined;
}

export function keyAction(key: string): Types.Action | undefined {
  if (key === 'ArrowLeft') return 'previous';
  if (key === 'ArrowRight') return 'next';
  if (key === ' ') return 'pause';
  return undefined;
}

export function indexAfterRefresh(
  previous: ReadonlyArray<Types.Item>,
  index: number,
  next: ReadonlyArray<Types.Item>,
): number {
  const currentId = previous[index]?.id;
  if (currentId === undefined) return 0;
  const found = next.findIndex((item) => item.id === currentId);
  return found === -1 ? 0 : found;
}

export function remainingMs(remaining: number, startedAt: number, now: number): number {
  return Math.max(0, remaining - (now - startedAt));
}
