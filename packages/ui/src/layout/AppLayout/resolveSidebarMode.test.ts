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

  it('maps push to overlay on tablet', () => {
    const result = resolveSidebarMode({
      requestedMode: 'push',
      breakpoint: 'tablet',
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

  it('maps icon to overlay on tablet', () => {
    const result = resolveSidebarMode({
      requestedMode: 'icon',
      breakpoint: 'tablet',
    });

    expect(result.resolvedMode).toBe('overlay');
    expect(result.supportsContextClose).toBe(true);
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

  // ---------------------------------------------------------------------------
  // Feature 019: Context Close Support (T010)
  // ---------------------------------------------------------------------------

  describe('supportsContextClose flag', () => {
    it('is true for overlay mode on desktop', () => {
      const result = resolveSidebarMode({
        requestedMode: 'overlay',
        breakpoint: 'desktop',
      });

      expect(result.resolvedMode).toBe('overlay');
      expect(result.supportsContextClose).toBe(true);
    });

    it('is true for overlay mode on tablet', () => {
      const result = resolveSidebarMode({
        requestedMode: 'overlay',
        breakpoint: 'tablet',
      });

      expect(result.resolvedMode).toBe('overlay');
      expect(result.supportsContextClose).toBe(true);
    });

    it('is true when push/icon are converted to overlay on mobile and tablet', () => {
      const pushResult = resolveSidebarMode({
        requestedMode: 'push',
        breakpoint: 'mobile',
      });
      const iconResult = resolveSidebarMode({
        requestedMode: 'icon',
        breakpoint: 'mobile',
      });
      const pushTabletResult = resolveSidebarMode({
        requestedMode: 'push',
        breakpoint: 'tablet',
      });
      const iconTabletResult = resolveSidebarMode({
        requestedMode: 'icon',
        breakpoint: 'tablet',
      });

      expect(pushResult.resolvedMode).toBe('overlay');
      expect(pushResult.supportsContextClose).toBe(true);

      expect(iconResult.resolvedMode).toBe('overlay');
      expect(iconResult.supportsContextClose).toBe(true);

      expect(pushTabletResult.resolvedMode).toBe('overlay');
      expect(pushTabletResult.supportsContextClose).toBe(true);

      expect(iconTabletResult.resolvedMode).toBe('overlay');
      expect(iconTabletResult.supportsContextClose).toBe(true);
    });

    it('is false for push mode on desktop', () => {
      const result = resolveSidebarMode({
        requestedMode: 'push',
        breakpoint: 'desktop',
      });

      expect(result.resolvedMode).toBe('push');
      expect(result.supportsContextClose).toBe(false);
    });

    it('is false for icon mode on desktop', () => {
      const result = resolveSidebarMode({
        requestedMode: 'icon',
        breakpoint: 'desktop',
      });

      expect(result.resolvedMode).toBe('icon');
      expect(result.supportsContextClose).toBe(false);
    });

    it('is false for none mode', () => {
      const result = resolveSidebarMode({
        requestedMode: 'none',
        breakpoint: 'desktop',
      });

      expect(result.resolvedMode).toBe('none');
      expect(result.supportsContextClose).toBe(false);
    });
  });

  // ---------------------------------------------------------------------------
  // Feature 019: Contract Validation (T024)
  // Validates alignment with contracts/sidebar-overlay-behavior.yaml
  // ---------------------------------------------------------------------------

  describe('overlay mode contract behaviors', () => {
    it('overlay always supports context close (backdrop + escape) per contract', () => {
      // Contract: /layout/sidebar/context-close endpoint requires overlay to support
      // all close triggers: escape, backdropClick, closeButton, routeNavigation
      const desktopOverlay = resolveSidebarMode({
        requestedMode: 'overlay',
        breakpoint: 'desktop',
      });
      const tabletOverlay = resolveSidebarMode({
        requestedMode: 'overlay',
        breakpoint: 'tablet',
      });
      const mobileOverlay = resolveSidebarMode({
        requestedMode: 'overlay',
        breakpoint: 'mobile',
      });

      expect(desktopOverlay.supportsContextClose).toBe(true);
      expect(tabletOverlay.supportsContextClose).toBe(true);
      expect(mobileOverlay.supportsContextClose).toBe(true);
    });

    it('tablet/mobile conversion to overlay inherits context close support', () => {
      // Contract: When push/icon convert to overlay on tablet/mobile, they must support
      // the same contextual close behavior as explicit overlay
      const pushMobile = resolveSidebarMode({
        requestedMode: 'push',
        breakpoint: 'mobile',
      });
      const iconMobile = resolveSidebarMode({
        requestedMode: 'icon',
        breakpoint: 'mobile',
      });
      const pushTablet = resolveSidebarMode({
        requestedMode: 'push',
        breakpoint: 'tablet',
      });
      const iconTablet = resolveSidebarMode({
        requestedMode: 'icon',
        breakpoint: 'tablet',
      });

      expect(pushMobile.resolvedMode).toBe('overlay');
      expect(pushMobile.supportsContextClose).toBe(true);

      expect(iconMobile.resolvedMode).toBe('overlay');
      expect(iconMobile.supportsContextClose).toBe(true);

      expect(pushTablet.resolvedMode).toBe('overlay');
      expect(pushTablet.supportsContextClose).toBe(true);

      expect(iconTablet.resolvedMode).toBe('overlay');
      expect(iconTablet.supportsContextClose).toBe(true);
    });

    it('non-overlay modes reject context close contract', () => {
      // Contract: Push and icon modes on desktop do NOT implement
      // /layout/sidebar/context-close endpoint (backdrop disabled)
      const push = resolveSidebarMode({
        requestedMode: 'push',
        breakpoint: 'desktop',
      });
      const icon = resolveSidebarMode({
        requestedMode: 'icon',
        breakpoint: 'desktop',
      });
      const none = resolveSidebarMode({
        requestedMode: 'none',
        breakpoint: 'desktop',
      });

      expect(push.supportsContextClose).toBe(false);
      expect(icon.supportsContextClose).toBe(false);
      expect(none.supportsContextClose).toBe(false);
    });
  });
});
