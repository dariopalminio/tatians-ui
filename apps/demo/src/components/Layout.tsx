import { createContext, useContext, useState, useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { ThemeToggle, useLayoutContext } from '@tatians-react-ui-lib/ui';
import { AppLayout, Topbar, Content, Footer } from '@tatians-react-ui-lib/ui';
import type { SidebarMode } from '@tatians-react-ui-lib/ui';
import { SidebarDemo } from './SidebarDemo';
import logo from '../assets/logo.svg';
import { FooterContent, FooterData } from './FooterContent';
import { FOOTER_COLUMNS, SOCIAL_LINKS } from '../constants';

// Demo-only context for sidebar mode and topbar behavior selection
interface DemoModeContextValue {
  sidebarMode: SidebarMode;
  setSidebarMode: (mode: SidebarMode) => void;
  topbarTransparent: boolean;
  setTopbarTransparent: (v: boolean) => void;
}

const DemoModeContext = createContext<DemoModeContextValue>({
  sidebarMode: 'push',
  setSidebarMode: () => { },
  topbarTransparent: false,
  setTopbarTransparent: () => { },
});

export const useDemoMode = () => useContext(DemoModeContext);

function LayoutContent() {
  const { sidebarMode, sidebarOpen, closeSidebar } = useLayoutContext();
  const { sidebarMode: requestedSidebarMode, topbarTransparent } = useDemoMode();
  const location = useLocation();
  const isIconMode = sidebarMode === 'icon';

  // Ref to the scrollable content+footer area — used by Topbar for scroll detection
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  // Close sidebar on navigation (FR-009: cierre automático por navegación en overlay)
  // Only trigger on pathname change, not on sidebarOpen change
  useEffect(() => {
    if (sidebarMode === 'overlay' && sidebarOpen) {
      closeSidebar();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  const footerData: FooterData = {
    brand: {
      logo: logo,
      name: 'Tatians',
      description: 'The enterprise-grade UI library for modern web applications. Built for humans, optimized for AI.',
    },
    columns: FOOTER_COLUMNS,
    socialLinks: SOCIAL_LINKS,
    copyright: `© ${new Date().getFullYear()} Tatians UI. All rights reserved.`,
  };

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <SidebarDemo />

      {/*
        Column layout: Topbar is fixed at the top outside the scroll area.
        scrollAreaRef wraps Content+Footer — this is the actual scroll container.
        display: block (not flex) on the scroll area prevents Content's flex:1 from
        taking effect, allowing natural height growth and outer-div scroll.
      */}
      <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, overflow: 'hidden' }}>
        <Topbar
          sticky
          background={topbarTransparent ? 'default' : 'gradient'}
          transparentToSolid={topbarTransparent}
          scrollThreshold={64}
          scrollContainerRef={scrollAreaRef}
          testId='main-topbar'
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div className="flex items-center gap-3">
                <img
                  src={logo}
                  alt="Tatians Logo"
                  className="w-9 h-9 rounded-full object-cover border border-neutral-200 shadow-sm"
                />
                <span className="font-display font-bold text-xl tracking-tight" style={{ color: 'var(--brand-600)' }}>
                  Tatians UI Demo
                </span>
              </div>

              <span
                style={{
                  padding: '0.25rem 0.5rem',
                  borderRadius: '4px',
                  backgroundColor: 'var(--ui-bg-surface-secondary)',
                  color: 'var(--ui-fg-default)',
                  fontSize: '0.75rem',
                  fontWeight: 500,
                }}
              >
                Requested: {requestedSidebarMode}
              </span>
              <span
                style={{
                  padding: '0.25rem 0.5rem',
                  borderRadius: '4px',
                  backgroundColor: 'var(--ui-bg-surface-secondary)',
                  color: 'var(--ui-fg-default)',
                  fontSize: '0.75rem',
                  fontWeight: 500,
                }}
              >
                Effective: {sidebarMode}
              </span>
              <span
                style={{
                  padding: '0.25rem 0.5rem',
                  borderRadius: '4px',
                  backgroundColor: sidebarOpen ? 'var(--ui-color-success, #4caf50)' : 'var(--ui-bg-surface-secondary)',
                  color: sidebarOpen ? 'white' : 'var(--ui-fg-default)',
                  fontSize: '0.75rem',
                  fontWeight: 500,
                }}
              >
                {isIconMode
                  ? (sidebarOpen ? 'Pinned Expanded' : 'Compact')
                  : (sidebarOpen ? 'Open' : 'Closed')}
              </span>
            </div>
            <ThemeToggle testId='theme-toggle' />
          </div>
        </Topbar>

        {/*
          Scroll area: block layout so Content's flex:1 has no effect.
          All scrolling happens here — Topbar listens to this element.
        */}
        <div
          ref={scrollAreaRef}
          data-testid="main-scroll-area"
          style={{ flex: 1, overflowY: 'auto', minHeight: 0 }}
        >
          <div id="main-content" tabIndex={-1}>
            <Content padding="lg" testId='main-content'>
              <Outlet />
            </Content>
          </div>

          <Footer height="350px" testId='main-footer'>
            <FooterContent data={footerData} />
          </Footer>
        </div>
      </div>
    </>
  );
}

export function Layout() {
  const [sidebarMode, setSidebarMode] = useState<SidebarMode>('push');
  const [topbarTransparent, setTopbarTransparent] = useState(false);

  return (
    <DemoModeContext.Provider value={{ sidebarMode, setSidebarMode, topbarTransparent, setTopbarTransparent }}>
      <AppLayout
        hasSider={sidebarMode !== 'none'}
        sidebarMode={sidebarMode}
        sidebarDefaultOpen={false}
        testId="demo-layout"
      >
        <LayoutContent />
      </AppLayout>
    </DemoModeContext.Provider>
  );
}
