/**
 * Fallout built-in theme contract, asserted against the sheet text on disk:
 * every alias/specific token declared by design-platform.css has an override
 * (so no surface silently falls back to the neutral dark palette), the theme
 * ships built-in on the dark scheme, and the core surfaces keep readable
 * contrast.
 */
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { Context } from '@deepseek-ai/cordis'
import { stubSettingsScope } from '@deepseek-ai/dsh-client-test-runtime'
import { describe, expect, it } from 'vitest'
import { FALLOUT_TOKENS } from '../src/client/fallout-tokens.ts'
import { ThemeRuntime } from '../src/client/index.ts'
import type { ThemeSettings } from '../src/theme-settings.ts'

const platformCss = readFileSync(
  fileURLToPath(new URL('../src/styles/design-platform.css', import.meta.url)),
  'utf8',
)

const declaredTokens = [...platformCss.matchAll(/(--dsw-(?:alias|specific)-[a-z0-9-]+)/g)]
  .map(([, name = '']) => name)
  .sort()

describe('Fallout built-in theme', () => {
  it('covers every alias and specific token declared by the platform sheet', () => {
    const covered = new Set(Object.keys(FALLOUT_TOKENS))
    const missing = [...new Set(declaredTokens)].filter(name => !covered.has(name))
    expect(missing).toEqual([])
    // No stale overrides for names the sheet no longer declares.
    expect(Object.keys(FALLOUT_TOKENS).filter(name => !declaredTokens.includes(name))).toEqual([])
  })

  it('ships built-in on the dark scheme and resolves as the active theme', () => {
    const theme = new ThemeRuntime(new Context(), stubSettingsScope<ThemeSettings>().scope)
    const fallout = theme.getTheme().themes.find(t => t.id === 'fallout')
    expect(fallout).toMatchObject({ colorScheme: 'dark' })
    theme.setTheme('fallout')
    expect(theme.getTheme().active).toBe(fallout)
    expect(theme.getTheme().active.colorScheme).toBe('dark')
  })

  it('keeps readable contrast between the base surface and primary text', () => {
    const background = FALLOUT_TOKENS['--dsw-alias-bg-base']!
    const foreground = FALLOUT_TOKENS['--dsw-alias-label-primary']!
    expect(background).not.toBe(foreground)
    // Phosphor surfaces: near-black green base, bright green text.
    expect(background.startsWith('#04')).toBe(true)
    expect(foreground.startsWith('#8d')).toBe(true)
  })
})
