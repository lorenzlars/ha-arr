import { css } from 'lit';

import * as Constants from '../config/constants';
import type * as Types from '../config/types';

export function customProperties(config: Types.Config): Record<string, string> {
  return {
    '--ha-arr-slide-duration': `${config.slide_duration}s`,
    '--ha-arr-crossfade': `${Constants.TIMING.CROSSFADE_MS}ms`,
    '--ha-arr-accent': Constants.THEME_COLORS.includes(config.accent_color)
      ? `var(--${config.accent_color}-color)`
      : config.accent_color,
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
    --ha-arr-accent: var(--primary-color, #03a9f4);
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
    --ha-arr-footer-height: 2.5em;
    position: absolute;
    inset: 0;
    display: grid;
    outline: none;
  }

  .carousel:focus-visible {
    box-shadow: inset 0 0 0 2px var(--ha-arr-accent);
  }

  .slides {
    grid-area: 1 / 1;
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
    padding: var(--ha-arr-gap) var(--ha-arr-gap) var(--ha-arr-footer-height);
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

  .poster-frame {
    position: relative;
    height: 100%;
    max-width: 100%;
    min-height: 0;
    aspect-ratio: 2 / 3;
    overflow: hidden;
    border-radius: var(--ha-arr-radius);
    box-shadow: var(--ha-arr-poster-shadow);
  }

  .poster {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .placeholder {
    box-sizing: border-box;
    display: grid;
    place-items: center;
    padding: 1em;
    background: var(--ha-arr-raised);
    border: 1px solid var(--ha-arr-border);
    border-radius: inherit;
    font-weight: 600;
    text-align: center;
  }

  .info {
    --ha-arr-text-size: clamp(0.75rem, min(3.6cqi, 5.8cqh), 1.0625rem);
    --ha-arr-body-size: clamp(0.9375rem, min(4.5cqi, 7.25cqh), 1.3125rem);
    container: ha-arr-info / inline-size;
    position: relative;
    justify-self: stretch;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: calc(var(--ha-arr-gap) * 0.45);
    min-width: 0;
    text-align: center;
  }

  .title,
  .episode-name,
  .overview {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    overflow: hidden;
    margin: 0;
  }

  .title {
    -webkit-line-clamp: 2;
    font-size: clamp(1.25rem, min(8.125cqi, 11.25cqh), 2.5rem);
    font-weight: 700;
    line-height: 1.15;
  }

  .episode-name {
    -webkit-line-clamp: 1;
    font-size: var(--ha-arr-body-size);
    font-weight: 600;
  }

  .meta {
    --ha-arr-badge-height: 1.75em;
    --ha-arr-badge-gap: 0.35em;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: var(--ha-arr-badge-gap);
    max-height: calc(var(--ha-arr-badge-height) * 2 + var(--ha-arr-badge-gap));
    margin: 0;
    padding: 0;
    overflow: hidden;
    list-style: none;
    color: var(--ha-arr-text-muted);
    font-size: var(--ha-arr-text-size);
  }

  .meta-part {
    --mdc-icon-size: 1.1em;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    gap: 0.3em;
    height: var(--ha-arr-badge-height);
    max-width: 100%;
    padding: 0 0.65em 0 0.5em;
    border-radius: 999px;
    background: var(--ha-arr-raised);
    border: 1px solid var(--ha-arr-border);
    white-space: nowrap;
  }

  .meta-part ha-icon {
    flex: none;
  }

  .meta-part span {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .footer {
    grid-area: 1 / 1;
    align-self: end;
    position: relative;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.4em;
    height: var(--ha-arr-footer-height);
    padding: 0 var(--ha-arr-gap);
    color: var(--ha-arr-accent);
    font-weight: 600;
    pointer-events: none;
  }

  .jellyfin-logo {
    flex: none;
    width: 1.15em;
    height: 1.15em;
    background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 72 72'%3E%3ClinearGradient id='g' x1='12' y1='30' x2='72' y2='63' gradientUnits='userSpaceOnUse'%3E%3Cstop stop-color='%23AA5CC3'/%3E%3Cstop offset='1' stop-color='%2300A4DC'/%3E%3C/linearGradient%3E%3Cpath fill='url(%23g)' d='M24.2116 49.1581C22.6599 46.0424 32.8378 27.5879 35.9999 27.5879C39.1666 27.5895 49.3228 46.0764 47.7882 49.1581C46.2536 52.2398 25.7632 52.2738 24.2116 49.1581Z'/%3E%3Cpath fill='url(%23g)' fill-rule='evenodd' d='M0.481861 64.9951C-4.19479 55.6047 26.4765 0 36 0C45.5328 0 76.153 55.713 71.5274 64.9951C66.9018 74.2773 5.15852 74.3856 0.481861 64.9951ZM12.7358 56.847C15.8005 62.9995 56.2536 62.9314 59.2843 56.847C62.3149 50.761 42.2515 14.2605 36.0093 14.2605C29.767 14.2605 9.67118 50.6944 12.7358 56.847Z'/%3E%3C/svg%3E")
      center / contain no-repeat;
  }

  .visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  .overview {
    -webkit-line-clamp: 3;
    color: var(--ha-arr-text-muted);
    font-size: var(--ha-arr-body-size);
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
    top: 0.5rem;
    left: 0.5rem;
    display: flex;
    align-items: center;
    gap: 0.5em;
    padding: 0.1em 0.55em;
    border-radius: 999px;
    background: rgba(0, 0, 0, 0.6);
    color: #fff;
    font-size: 0.75rem;
    white-space: nowrap;
    pointer-events: none;
  }

  .counter {
    font-variant-numeric: tabular-nums;
    letter-spacing: 0.04em;
  }

  .paused-pill {
    box-sizing: border-box;
    width: 0.65em;
    height: 0.75em;
    border-inline: 0.22em solid currentColor;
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
    .carousel {
      --ha-arr-poster-column: min(66.667cqh, 40%);
    }

    .slide {
      padding: 0;
    }

    .stage {
      grid-template-columns: var(--ha-arr-poster-column) minmax(0, 1fr);
      grid-template-rows: minmax(0, 1fr);
      align-items: stretch;
      justify-items: start;
      max-width: none;
    }

    .poster-frame {
      width: 100%;
      border-radius: 0;
      box-shadow: none;
    }

    .info {
      box-sizing: border-box;
      align-items: flex-start;
      margin-bottom: var(--ha-arr-footer-height);
      padding: var(--ha-arr-gap) var(--ha-arr-gap) 0 0;
      overflow: hidden;
      text-align: left;
    }

    .meta {
      justify-content: flex-start;
    }

    .overview {
      -webkit-line-clamp: 4;
    }

    .footer {
      justify-content: flex-start;
      padding-inline-start: calc(var(--ha-arr-poster-column) + var(--ha-arr-gap));
    }
  }

  @container ha-arr (orientation: landscape) and (max-height: 14rem) {
    .overview {
      display: none;
    }
  }

  @container ha-arr (orientation: portrait) and (max-height: 24rem) {
    .title {
      -webkit-line-clamp: 1;
    }

    .meta {
      max-height: var(--ha-arr-badge-height);
    }

    .overview {
      display: none;
    }
  }

  @container ha-arr-info (max-width: 20rem) {
    .meta-part.genres {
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
