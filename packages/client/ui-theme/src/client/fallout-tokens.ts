/**
 * Built-in Fallout (Pip-Boy) theme: alias-layer token overrides over the dark
 * base palette. Every `--dsw-alias-*` / `--dsw-specific-*` name declared by
 * design-platform.css is present here (the fallout.client spec enforces the
 * sweep against the sheet text), so no surface falls back to the neutral dark
 * palette. Values are phosphor greens on near-black green; the amber/red
 * state hues keep warnings and errors distinguishable on the CRT.
 */

import type { ThemeTokens } from './index.ts'

/** Phosphor green accents for the Fallout theme (shared with the CSS flavor sheet). */
export const PHOSPHOR_GREEN = '#5dff6e'
/** Brighter text green, kept off pure #fff so surfaces stay terminal-like. */
export const PHOSPHOR_TEXT = '#8dffab'
/** Amber used by warnings; Fallout terminals reserve amber for emphasis. */
export const FALLOUT_AMBER = '#ffb84d'
/** Terminal red for errors. */
export const FALLOUT_RED = '#ff6b5e'

/** Alias-token overrides applied as inline variables on body for the Fallout theme. */
export const FALLOUT_TOKENS: ThemeTokens = Object.freeze({
  '--dsw-alias-bg-base': '#04120a',
  '--dsw-alias-bg-layer-1': '#07190d',
  '--dsw-alias-bg-layer-2': '#0a2113',
  '--dsw-alias-bg-layer-3': '#0d2918',
  '--dsw-alias-bg-mask-1': 'rgba(0, 0, 0, 0.5)',
  '--dsw-alias-bg-mask-2': 'rgba(0, 0, 0, 0.2)',
  '--dsw-alias-bg-mask-3': 'rgba(0, 0, 0, 0.48)',
  '--dsw-alias-bg-mask-drop': 'rgba(2, 10, 5, 0.7)',
  '--dsw-alias-bg-mask-photo': 'rgba(0, 0, 0, 0.88)',
  '--dsw-alias-bg-module-platform': '#0a2113',
  '--dsw-alias-bg-multi-select': '#07190d',
  '--dsw-alias-bg-overlay': '#12351f',
  '--dsw-alias-bg-skeleton': 'rgba(141, 255, 171, 0.08)',
  '--dsw-alias-border-inverted': 'rgba(141, 255, 171, 0.06)',
  '--dsw-alias-border-inverted2': 'rgba(141, 255, 171, 0.08)',
  '--dsw-alias-border-l1': 'rgba(87, 201, 124, 0.14)',
  '--dsw-alias-border-l2': 'rgba(87, 201, 124, 0.22)',
  '--dsw-alias-border-l2-darkmode-thin': 'rgba(87, 201, 124, 0.14)',
  '--dsw-alias-border-l3': 'rgba(87, 201, 124, 0.3)',
  '--dsw-alias-border-l4': 'rgba(87, 201, 124, 0.38)',
  '--dsw-alias-brand-primary': PHOSPHOR_TEXT,
  '--dsw-alias-brand-primary-invert': '#04120a',
  '--dsw-alias-brand-primary-new-colorprimary-new-color': PHOSPHOR_GREEN,
  '--dsw-alias-brand-text': PHOSPHOR_TEXT,
  '--dsw-alias-button-contrast-fill': '#04120a',
  '--dsw-alias-button-elevated-fill': '#12351f',
  '--dsw-alias-button-floating-fill': '#0a2113',
  '--dsw-alias-button-floating-hover': '#0d2918',
  '--dsw-alias-button-ghost-active-border': '#3a9b5c',
  '--dsw-alias-button-ghost-active-fill': '#12351f',
  '--dsw-alias-button-ghost-active-hover': '#0d2918',
  '--dsw-alias-button-info-fill': PHOSPHOR_GREEN,
  '--dsw-alias-button-info-hover': '#57c97c',
  '--dsw-alias-button-primary-dimmed': '#12351f',
  '--dsw-alias-button-primary-fill': PHOSPHOR_GREEN,
  '--dsw-alias-button-primary-hover': '#7dffa3',
  '--dsw-alias-button-tool-bar-fill': 'rgba(37, 107, 63, 0.5)',
  '--dsw-alias-button-tool-bar-fill-invisible': 'rgba(4, 18, 10, 0.36)',
  '--dsw-alias-button-tool-bar-hover': 'rgba(37, 107, 63, 0.6)',
  '--dsw-alias-interactive-bg-active': 'rgba(141, 255, 171, 0.14)',
  '--dsw-alias-interactive-bg-hover': 'rgba(141, 255, 171, 0.08)',
  '--dsw-alias-interactive-bg-hover-accent': 'rgba(141, 255, 171, 0.22)',
  '--dsw-alias-interactive-bg-hover-danger': 'rgba(255, 107, 94, 0.15)',
  '--dsw-alias-interactive-bg-hover-solid': '#0d2918',
  '--dsw-alias-label-caption': '#3a9b5c',
  '--dsw-alias-label-dimmed': '#256b3f',
  '--dsw-alias-label-primary': PHOSPHOR_TEXT,
  '--dsw-alias-label-primary-bluish': PHOSPHOR_TEXT,
  '--dsw-alias-label-primary-dimmed': '#57c97c',
  '--dsw-alias-label-primary-foreground': '#04120a',
  '--dsw-alias-label-primary-inverted': '#04120a',
  '--dsw-alias-label-secondary': '#57c97c',
  '--dsw-alias-label-tertiary': '#3a9b5c',
  '--dsw-alias-markdown-citation': '#0d2918',
  '--dsw-alias-markdown-code-block': '#06150c',
  '--dsw-alias-markdown-code-block-banner': '#07190d',
  '--dsw-alias-markdown-code-segment-selected': '#0d2918',
  '--dsw-alias-markdown-code-segment-unselected': '#06150c',
  '--dsw-alias-markdown-inline-code': '#0d2918',
  '--dsw-alias-markdown-placeholder': '#12351f',
  '--dsw-alias-markdown-tag': '#0d2918',
  '--dsw-alias-scrollbar-bg-l1': '#12351f',
  '--dsw-alias-scrollbar-bg-l2': '#1a4a2c',
  '--dsw-alias-scrollbar-hover-l1': '#1a4a2c',
  '--dsw-alias-scrollbar-hover-l2': '#256b3f',
  '--dsw-alias-state-business-primary': PHOSPHOR_GREEN,
  '--dsw-alias-state-business-tertiary': '#0d2918',
  '--dsw-alias-state-error-primary': FALLOUT_RED,
  '--dsw-alias-state-error-secondary': FALLOUT_RED,
  '--dsw-alias-state-success-primary': PHOSPHOR_GREEN,
  '--dsw-alias-state-success-secondary': '#57c97c',
  '--dsw-alias-state-success-tertiary': '#0d2918',
  '--dsw-alias-state-warn-label': FALLOUT_AMBER,
  '--dsw-alias-state-warn-primary': FALLOUT_AMBER,
  '--dsw-alias-state-warn-secondary': FALLOUT_AMBER,
  '--dsw-alias-state-warn-tertiary': '#1f1806',
  '--dsw-alias-toast-bg': '#12351f',
  '--dsw-alias-tooltip-bg': '#0d2918',
  '--dsw-specific-bubble': '#07190d',
  '--dsw-specific-bubble-highlight': '#0d2918',
  '--dsw-specific-input-major': '#07190d',
  '--dsw-specific-login-input': '#0a2113',
  '--dsw-specific-menu': '#0d2918',
  '--dsw-specific-selector': '#0a2113',
  '--dsw-specific-sidebar-fill': '#06150c',
  '--dsw-specific-sidebar-nav-item-active': '#12351f',
  '--dsw-specific-sidebar-nav-item-active-accent': '#0d2918',
  '--dsw-specific-sidebar-nav-item-hover': '#0a2113',
  '--dsw-specific-tip': '#12351f',
})
