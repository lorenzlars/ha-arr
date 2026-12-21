import { css } from 'lit';

import * as Constants from '../config/constants';
import type * as Types from '../config/types';

export function customProperties(config: Types.Config): Record<string, string> {
  return {
    '--ha-arr-slide-duration': `${config.slide_duration}s`,
    '--ha-arr-crossfade': `${Constants.TIMING.CROSSFADE_MS}ms`,
  };
}

export const cardStyles = css`
  :host {
    --ha-arr-surface: var(--ha-card-background, var(--card-background-color, #fff));
    --ha-arr-text: var(--primary-text-color, #212121);
    --ha-arr-text-muted: var(--secondary-text-color, #727272);
    --ha-arr-border: var(--divider-color, rgba(0, 0, 0, 0.12));
    --ha-arr-raised: color-mix(in srgb, var(--primary-text-color, #212121) 6%, transparent);
    --ha-arr-track: color-mix(in srgb, var(--primary-text-color, #212121) 16%, transparent);
    --ha-arr-accent: var(--accent-color, var(--primary-color, #03a9f4));
    --ha-arr-radius: var(--ha-card-border-radius, 12px);
    --ha-arr-poster-shadow: 0 0.75rem 1.5rem rgba(0, 0, 0, 0.25);
    display: block;
  }

  :host([layout='grid']),
  :host([layout='panel']) {
    height: 100%;
  }

  ha-card {
    position: relative;
    overflow: hidden;
    container: ha-arr / inline-size;
    background: var(--ha-arr-surface);
    color: var(--ha-arr-text);
  }

  ha-card:has(> .carousel) {
    aspect-ratio: var(--ha-arr-aspect-ratio, 3 / 4);
    container-type: size;
  }

  :host([layout='grid']) ha-card,
  :host([layout='panel']) ha-card {
    height: 100%;
    aspect-ratio: auto;
    container-type: size;
  }

  ha-card.backdrop {
    --ha-arr-surface: #06070b;
    --ha-arr-text: #f3f4f8;
    --ha-arr-text-muted: #a2abbb;
    --ha-arr-border: rgba(255, 255, 255, 0.12);
    --ha-arr-raised: rgba(255, 255, 255, 0.06);
    --ha-arr-track: rgba(255, 255, 255, 0.16);
    --ha-arr-poster-shadow: 0 1.5rem 3rem rgba(0, 0, 0, 0.55);
  }

  .carousel,
  .notice {
    --ha-arr-gap: clamp(0.5rem, 3cqmin, 1.25rem);
    font-size: clamp(0.75rem, 3.4cqmin, 1.125rem);
    line-height: 1.4;
  }

  .carousel {
    position: absolute;
    inset: 0;
    display: grid;
    outline: none;
  }

  .carousel:focus-visible {
    box-shadow: inset 0 0 0 2px var(--ha-arr-accent);
  }

  .slides {
    display: grid;
    min-height: 0;
  }

  .slide {
    grid-area: 1 / 1;
    position: relative;
    display: grid;
    place-items: center;
    min-height: 0;
    overflow: hidden;
    isolation: isolate;
    padding: calc(var(--ha-arr-gap) + 1.25em) var(--ha-arr-gap) var(--ha-arr-gap);
    box-sizing: border-box;
  }

  .slide.entering {
    animation: fade-in var(--ha-arr-crossfade) ease both;
  }

  .slide.leaving {
    animation: fade-out var(--ha-arr-crossfade) ease both;
    pointer-events: none;
  }

  .slide.leaving + .slide.entering {
    animation-delay: var(--ha-arr-crossfade);
  }

  .backdrop-image {
    position: absolute;
    inset: -3rem;
    width: calc(100% + 6rem);
    height: calc(100% + 6rem);
    object-fit: cover;
    filter: blur(2.5rem) brightness(0.32) saturate(1.3);
    z-index: -1;
  }

  .stage {
    display: grid;
    gap: var(--ha-arr-gap);
    grid-template-rows: minmax(0, 1fr) auto;
    justify-items: center;
    width: 100%;
    height: 100%;
    max-width: 34rem;
    min-height: 0;
  }

  .poster {
    height: 100%;
    width: auto;
    max-width: 100%;
    min-height: 0;
    object-fit: contain;
    border-radius: var(--ha-arr-radius);
    box-shadow: var(--ha-arr-poster-shadow);
  }

  .placeholder {
    aspect-ratio: 2 / 3;
    box-sizing: border-box;
    display: grid;
    place-items: center;
    padding: 1em;
    background: var(--ha-arr-raised);
    border: 1px solid var(--ha-arr-border);
    font-weight: 600;
    text-align: center;
    box-shadow: none;
  }

  .info {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: calc(var(--ha-arr-gap) * 0.45);
    max-width: 100%;
    min-width: 0;
    text-align: center;
  }

  .title,
  .meta,
  .overview {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    overflow: hidden;
    margin: 0;
  }

  .title {
    -webkit-line-clamp: 2;
    font-size: clamp(1.05rem, 6cqmin, 2rem);
    font-weight: 700;
    line-height: 1.15;
  }

  .meta {
    -webkit-line-clamp: 2;
    color: var(--ha-arr-text-muted);
    font-size: 0.8em;
  }

  .meta-part {
    display: inline-block;
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    vertical-align: bottom;
    white-space: nowrap;
  }

  .added {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 0.5em;
    margin: 0;
  }

  .added-label {
    color: var(--ha-arr-text-muted);
    font-size: 0.75em;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  .pill {
    border-radius: 999px;
    background: var(--ha-arr-raised);
    border: 1px solid var(--ha-arr-border);
    color: var(--ha-arr-accent);
    font-variant-numeric: tabular-nums;
    font-weight: 600;
    padding: 0.1em 0.5em;
  }

  .overview {
    -webkit-line-clamp: 3;
    color: var(--ha-arr-text-muted);
    font-size: 0.85em;
  }

  .progress {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: var(--ha-arr-track);
    z-index: 2;
  }

  .progress-bar {
    height: 100%;
    background: var(--ha-arr-accent);
    transform: scaleX(0);
    transform-origin: left;
    animation: fill var(--ha-arr-slide-duration) linear forwards;
  }

  .progress-bar.paused {
    animation-play-state: paused;
  }

  .status {
    position: absolute;
    top: calc(var(--ha-arr-gap) * 0.5);
    right: var(--ha-arr-gap);
    display: flex;
    align-items: center;
    gap: 0.5em;
    z-index: 2;
    pointer-events: none;
  }

  .counter {
    color: var(--ha-arr-text-muted);
    font-size: 0.7em;
    font-variant-numeric: tabular-nums;
    letter-spacing: 0.08em;
  }

  .paused-pill {
    border-radius: 999px;
    background: var(--ha-arr-raised);
    border: 1px solid var(--ha-arr-border);
    color: var(--ha-arr-text-muted);
    font-size: 0.65em;
    letter-spacing: 0.08em;
    padding: 0.15em 0.6em;
    text-transform: uppercase;
  }

  .controls {
    position: absolute;
    inset: 0;
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    z-index: 1;
    touch-action: pan-y;
  }

  .controls button {
    appearance: none;
    background: none;
    border: 0;
    margin: 0;
    padding: 0;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }

  .controls button:focus-visible {
    outline: 2px solid var(--ha-arr-accent);
    outline-offset: -2px;
  }

  .preload {
    position: absolute;
    width: 1px;
    height: 1px;
    opacity: 0;
    pointer-events: none;
  }

  .notice {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 0.5em;
    min-height: 100%;
    padding: 1.5em;
    box-sizing: border-box;
    text-align: center;
  }

  .notice-title {
    font-size: 1.1em;
    font-weight: 600;
  }

  .notice-message {
    margin: 0;
    color: var(--ha-arr-text-muted);
  }

  .notice.error .notice-message {
    color: var(--error-color, #db4437);
  }

  @container ha-arr (orientation: landscape) {
    .stage {
      grid-template-columns: auto minmax(0, 1fr);
      grid-template-rows: minmax(0, 1fr);
      align-items: center;
      justify-items: start;
      max-width: 52rem;
    }

    .info {
      align-items: flex-start;
      text-align: left;
    }

    .added {
      justify-content: flex-start;
    }

    .overview {
      -webkit-line-clamp: 4;
    }
  }

  @container ha-arr (orientation: portrait) and (max-height: 20rem) {
    .carousel {
      font-size: clamp(0.625rem, 3.4cqmin, 1.125rem);
    }

    .title {
      -webkit-line-clamp: 1;
      font-size: clamp(0.875rem, 6cqmin, 2rem);
    }

    .overview {
      display: none;
    }
  }

  @keyframes fill {
    from {
      transform: scaleX(0);
    }
    to {
      transform: scaleX(1);
    }
  }

  @keyframes fade-in {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  @keyframes fade-out {
    from {
      opacity: 1;
    }
    to {
      opacity: 0;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .slide.entering {
      animation: none;
    }

    .slide.leaving {
      display: none;
    }

    .progress-bar {
      animation: none;
      transform: scaleX(1);
    }
  }
`;
