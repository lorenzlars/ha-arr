import { describe, expect, it } from 'vitest';

import { buildItem } from './fixtures';
import * as Carousel from '../src/interaction/carousel';

describe('the carousel wraps around at both ends', () => {
  it('moves to the first slide after the last and to the last before the first', () => {
    expect(Carousel.step(2, 1, 3)).toBe(0);
    expect(Carousel.step(0, -1, 3)).toBe(2);
    expect(Carousel.step(1, 1, 3)).toBe(2);
  });

  it('stays on the first slide when there is nothing to show', () => {
    expect(Carousel.step(0, 1, 0)).toBe(0);
  });
});

describe('a pointer gesture is read as swipe, tap or nothing', () => {
  it('reads a horizontal move of 40 px or more as a swipe', () => {
    expect(Carousel.classifyGesture({ x: 100, y: 50 }, { x: 60, y: 60 })).toBe('next');
    expect(Carousel.classifyGesture({ x: 100, y: 50 }, { x: 140, y: 45 })).toBe('previous');
  });

  it('ignores a mostly vertical move so the dashboard can scroll', () => {
    expect(Carousel.classifyGesture({ x: 100, y: 50 }, { x: 55, y: 120 })).toBe('none');
  });

  it('reads a move within 10 px as a tap and anything between as nothing', () => {
    expect(Carousel.classifyGesture({ x: 100, y: 50 }, { x: 108, y: 42 })).toBe('tap');
    expect(Carousel.classifyGesture({ x: 100, y: 50 }, { x: 125, y: 50 })).toBe('none');
  });

  it('turns a tap into the action of the zone it started in', () => {
    expect(Carousel.gestureAction('tap', 'pause')).toBe('pause');
    expect(Carousel.gestureAction('tap', undefined)).toBeUndefined();
    expect(Carousel.gestureAction('next', 'previous')).toBe('next');
    expect(Carousel.gestureAction('none', 'next')).toBeUndefined();
  });

  it('knows only the three zones', () => {
    expect(Carousel.toZone('previous')).toBe('previous');
    expect(Carousel.toZone('elsewhere')).toBeUndefined();
  });
});

describe('the keyboard drives the carousel', () => {
  it('maps the arrow keys to previous and next and space to pause', () => {
    expect(Carousel.keyAction('ArrowLeft')).toBe('previous');
    expect(Carousel.keyAction('ArrowRight')).toBe('next');
    expect(Carousel.keyAction(' ')).toBe('pause');
    expect(Carousel.keyAction('Enter')).toBeUndefined();
  });
});

describe('a refresh keeps the slide the user is looking at', () => {
  const a = buildItem({ id: 'a' });
  const b = buildItem({ id: 'b' });
  const c = buildItem({ id: 'c' });

  it('follows the current item to its new position', () => {
    expect(Carousel.indexAfterRefresh([a, b], 1, [c, a, b])).toBe(2);
  });

  it('starts over when the current item is gone', () => {
    expect(Carousel.indexAfterRefresh([a, b], 1, [c, a])).toBe(0);
    expect(Carousel.indexAfterRefresh([], 0, [a])).toBe(0);
  });
});

describe('pausing keeps the rest of the slide time', () => {
  it('subtracts the time already shown and never goes below zero', () => {
    expect(Carousel.remainingMs(12000, 1000, 5000)).toBe(8000);
    expect(Carousel.remainingMs(12000, 1000, 20000)).toBe(0);
  });
});
