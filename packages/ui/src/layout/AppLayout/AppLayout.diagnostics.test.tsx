import { describe, expect, it, vi } from 'vitest';
import { render } from '@testing-library/react';
import { AppLayout } from './AppLayout';

function Probe() {
  return <div>Probe</div>;
}

describe('AppLayout diagnostics', () => {
  it('renders safely when mode is invalid and applies fallback', () => {
    const { container } = render(
      <AppLayout hasSider sidebarMode={'legacy-mode' as never} testId="layout-invalid-diagnostics">
        <Probe />
      </AppLayout>
    );

    const layout = container.querySelector('[data-testid="layout-invalid-diagnostics"]');
    expect(layout).toBeInTheDocument();
    expect(layout).not.toHaveClass('ui-app-layout--has-sider');
  });

  it('forwards diagnostics to a custom sink', () => {
    const sink = vi.fn();

    render(
      <AppLayout
        hasSider
        sidebarMode={'legacy-mode' as never}
        diagnosticSink={sink}
      >
        <Probe />
      </AppLayout>
    );

    expect(sink).toHaveBeenCalledWith(
      expect.objectContaining({
        code: 'UI001_INVALID_SIDEBAR_MODE',
        fallbackApplied: 'none',
      })
    );
  });

  it('emits compatibility diagnostic for legacy mode aliases', () => {
    const sink = vi.fn();

    render(
      <AppLayout
        hasSider
        sidebarMode={'persistent' as never}
        diagnosticSink={sink}
      >
        <Probe />
      </AppLayout>
    );

    expect(sink).toHaveBeenCalledWith(
      expect.objectContaining({
        code: 'UI002_LEGACY_SIDEBAR_MODE',
        fallbackApplied: 'push',
      })
    );
  });
});
