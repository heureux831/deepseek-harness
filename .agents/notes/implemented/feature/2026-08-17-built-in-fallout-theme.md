# Agent Note: Built-in Fallout theme

Status: implemented

English | [中文](2026-08-17-built-in-fallout-theme.zh.md)

## Problem

The web GUI shipped exactly two palettes (light and dark). A Fallout-themed Pip-Boy look — phosphor green on near-black with terminal typography — needed to be selectable like any other preference, persisted across reloads, applied before plugins activate, and kept readable across every surface. The theme registry already supported third-party id-based themes, but those stay in-process, do not cross the settings schema, and appear in no picker; the theme's own documented contract also forbids the theme plugin from touching the DOM.

## Decision

**Fallout ships as a built-in preference, not a registered third-party theme.** `THEME_PREFERENCES` becomes `['light', 'dark', 'system', 'fallout']`, so the preference crosses the Host settings schema, persists in `settings.yaml`, and appears as a fourth cube in the Appearance row. The built-in `ThemeDefinition` (`id: 'fallout'`, `colorScheme: 'dark'`) carries a full alias-token override map (`fallout-tokens.ts`): every `--dsw-alias-*` and `--dsw-specific-*` token declared by `design-platform.css` gets a phosphor value, so no surface falls back to the neutral dark palette. The `fallout.client` spec sweeps the platform sheet text and fails when a token is missing or stale.

**The presenter publishes the active theme id as a body attribute.** `ThemePresenter` sets `body[data-ds-theme]` from `active.id` (and the boot script sets the same attribute pre-plugin), retracting it on dispose like every other presenter-owned write. This gives any theme — not just Fallout — a CSS hook for non-token texture; ui-theme still never touches the DOM.

**A theme-scoped sheet adds the Pip-Boy terminal chrome.** `fallout.css` keys off `body[data-ds-theme="fallout"]`: it retints `--dsw-font-family` / `--ds-font-family-code` to a monospace stack (all `--dsw-font-*` tokens reference the pair, so every text role follows), squares every corner, draws inset-shadow double-line phosphor bezels around the frame, sidebar, details pane, composer, and dialogs (inset shadows, not borders, so the 100%-height content-box containers never overflow the viewport), prepends a PIP-BOY title bar to the sidebar and a terminal window header to the composer aligned to the input card's own box (same side clearance, same max width, centered the same way; targeting the hashed layout containers by their readable base names; the sidebar column becomes a flex stack so the title bar takes its own row, the root fills the remainder, and the bottom-pinned settings seat stays in view — the title bar hides via `:has(.collapsed)` in the 56px rail), colors the composer's native text caret phosphor green (no synthetic block cursor after the prompt: Chromium's `caret-shape: block` is unreliable inside a wrapping textarea, and a background block positioned in `ch` units drifts when the glyph width is not exactly `1ch`), lets the composer stats line wrap instead of ellipsizing so the cache-hit and token groups stay readable, layers CRT scanlines plus a vignette and radiation watermark on the body pseudo-elements, green-tints `::selection`, and gates every animation behind `prefers-reduced-motion: no-preference`. The sheet deliberately sets no body-wide `letter-spacing`: the composer renders the draft as two stacked text layers (the textarea's caret over the backdrop's glyphs) that must share identical metrics, and Chromium resolves `letter-spacing` to `normal` on textareas while the backdrop keeps the inherited value, so the layers drift by the accumulated spacing on long drafts — title bars and buttons set their own letter-spacing explicitly instead. Syntax highlighting gets a matching block in `shiki.css`. Palette values stay in tokens; the sheet adds only chrome, per the styling ownership rules.

## Alternatives considered

**Register Fallout as a third-party theme in a separate client plugin.** Rejected: third-party ids do not cross the settings schema, so the choice would not persist, and the Appearance row renders no picker for them — the user would have no way to select it.

**Keep the CRT flavor entirely in token overrides.** Rejected: tokens are colors; typography, the scanline overlay, and selection styling have no token home, and forcing them through the token map would leak presentation into the theme service contract.

**Have ui-theme toggle a body attribute itself.** Rejected: the theme plugin's documented contract is to never touch the DOM; the presenter already owns body attributes and retraction, so the id attribute belongs there.

## Consequences

The Appearance row offers four cubes; `fallout` persists through the Host settings path exactly like `dark`, the boot script paints the phosphor palette and theme id before the shell loading page renders, and switching to or from the theme retracts every presenter-written token and attribute. The theme is honest about scope: components that hardcode colors or effects outside the token system are not re-skinned. Presenter and boot behavior, the settings schema, the row, and the sheet completeness are pinned by unit specs, and the settings e2e drives the real gesture through the assembled app.

## Related

- [Host-backed web preferences](../bug-fix/2026-08-06-host-backed-web-preferences.md) — the persistence boundary `fallout` now crosses like the other built-in preferences.
- [Web styling system](../process/2026-07-19-web-styling-system.md) — the token ownership rules this theme extends.
