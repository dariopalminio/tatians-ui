import { describe, expect, it } from 'vitest';
import { resolveSidebarMode } from './resolveSidebarMode';

describe('resolveSidebarMode', () => {
  it('falls back to none and emits diagnostic for invalid mode', () => {
    const result = resolveSidebarMode({
      requestedMode: 'legacy-mode',
      breakpoint: 'desktop',
    });

    expect(result.resolvedMode).toBe('none');
    expect(result.supportsContextClose).toBe(false);
    expect(result.diagnostics).toHaveLength(1);
    expect(result.diagnostics[0]?.code).toBe('UI001_INVALID_SIDEBAR_MODE');
  });

  it('maps push to overlay on mobile', () => {
    const result = resolveSidebarMode({
      requestedMode: 'push',
      breakpoint: 'mobile',
    });

    expect(result.resolvedMode).toBe('overlay');
    expect(result.supportsContextClose).toBe(true);
    expect(result.diagnostics).toHaveLength(0);
  });

  it('keeps icon on desktop', () => {
    const result = resolveSidebarMode({
      requestedMode: 'icon',
      breakpoint: 'desktop',
    });

    expect(result.resolvedMode).toBe('icon');
    expect(result.supportsContextClose).toBe(false);
  });

  it('maps legacy persistent mode to push and emits compatibility diagnostic', () => {
    const result = resolveSidebarMode({
      requestedMode: 'persistent',
      breakpoint: 'desktop',
    });

    expect(result.normalizedMode).toBe('push');
    expect(result.resolvedMode).toBe('push');
    expect(result.supportsContextClose).toBe(false);
    expect(result.diagnostics).toHaveLength(1);
    expect(result.diagnostics[0]?.code).toBe('UI002_LEGACY_SIDEBAR_MODE');
  });
});
