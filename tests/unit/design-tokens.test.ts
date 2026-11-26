import { describe, it, expect } from 'vitest'
import { designTokens } from '@/config/design-tokens'

describe('design tokens', () => {
  it('accent primary is #E50914', () => {
    expect(designTokens.colors.accent.primary).toBe('#E50914')
  })

  it('accent hover is #F6121D', () => {
    expect(designTokens.colors.accent.hover).toBe('#F6121D')
  })

  it('background primary is #08090B', () => {
    expect(designTokens.colors.background.primary).toBe('#08090B')
  })

  it('text primary is #F5F5F5', () => {
    expect(designTokens.colors.text.primary).toBe('#F5F5F5')
  })

  it('border subtle is #272A30', () => {
    expect(designTokens.colors.border.subtle).toBe('#272A30')
  })

  it('default border radius is 8px', () => {
    expect(designTokens.borderRadius.DEFAULT).toBe('8px')
  })

  it('card border radius is 12px', () => {
    expect(designTokens.borderRadius.card).toBe('12px')
  })

  it('default transition duration is 200ms', () => {
    expect(designTokens.transitionDuration.DEFAULT).toBe('200ms')
  })
})
