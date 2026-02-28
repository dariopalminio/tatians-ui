/**
 * Layout Demo Component
 * 
 * Demonstrates the complete layout system with all components.
 * 
 * Feature: 007-layout-system
 * Feature: 008-sidebar-hybrid-mode (T058, T059)
 */

import { useLayoutContext } from '@tatians-react-ui-lib/ui';

export function LayoutInfoDemo() {
    // T059: Access layout context to display floating state
    const {
        siderCollapsed,
        breakpoint,
        sidebarFloating,
        floatingModeEnabled,
        setFloatingModeEnabled,
        sidebarOpenType,
        setSidebarOpenType,
        sidebarFloatingPinned,
    } = useLayoutContext();

    return (<>
        <h2>Welcome to the Layout System!</h2>
        <p>This demo showcases the complete layout system with:</p>
        <ul>
            <li><strong>Collapsible Sidebar</strong>: Click the ✕ button at the top-left to close, then click "☰ Open Sidebar" to open</li>
            <li><strong>Floating Mode Sidebar</strong>: Hover over collapsed sidebar to preview content without expanding permanently (enableFloatingMode)</li>
            <li><strong>Open Type Sidebar</strong>:  Configure floating ('float') or embedded ('push') Sidebar opening type (openType)</li>
            <li><strong>Mobile Drawer</strong>: Resize your window beloHover over collapsedw 768px to see the sidebar become a drawer</li>
            <li><strong>Sticky Topbar</strong>: Scroll down to see the header stay in place</li>
            <li><strong>Responsive Breakpoints</strong>: Mobile (&lt;768px), Tablet (768-1024px), Desktop (≥1024px)</li>
            <li><strong>Theme Integration</strong>: Works with light/dark mode automatically</li>
        </ul>

        {/* T058: Checkbox to toggle floating mode */}
        <div style={{
            marginTop: '1.5rem',
            padding: '1rem',
            background: 'var(--ui-color-surface-secondary, #f5f5f5)',
            borderRadius: '8px',
            border: '2px solid var(--ui-color-primary, #2196f3)'
        }}>
            <h3 style={{ marginTop: 0, marginBottom: '0.75rem' }}>🎯 Sidebar: Floating Mode Control</h3>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                <input
                    type="checkbox"
                    checked={floatingModeEnabled}
                    onChange={(e) => setFloatingModeEnabled(e.target.checked)}
                    data-testid="floating-mode-checkbox"
                    style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                />
                <span style={{ fontSize: '1rem', fontWeight: 500 }}>
                    Enable Floating Mode (Hover Preview)
                </span>
            </label>
            <p style={{ marginTop: '0.5rem', marginBottom: '0', fontSize: '0.875rem', color: 'var(--ui-color-text-secondary, #666)' }}>
                When enabled (enableFloatingMode=true), hovering over the collapsed sidebar will show a temporary preview.
            </p>
        </div>

        {/* Feature 009: Checkbox to toggle open type */}
        <div style={{
            marginTop: '1.5rem',
            padding: '1rem',
            background: 'var(--ui-color-surface-secondary, #f5f5f5)',
            borderRadius: '8px',
            border: '2px solid var(--ui-color-secondary, #9c27b0)'
        }}>
            <h3 style={{ marginTop: 0, marginBottom: '0.75rem' }}>🔀 Sidebar: Open Type Control</h3>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                <input
                    type="checkbox"
                    checked={sidebarOpenType === 'float'}
                    onChange={(e) => setSidebarOpenType(e.target.checked ? 'float' : 'push')}
                    data-testid="open-type-checkbox"
                    style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                />
                <span style={{ fontSize: '1rem', fontWeight: 500 }}>
                    Open as Float (overlay without displacing content)
                </span>
            </label>
            <p style={{ marginTop: '0.5rem', marginBottom: '0', fontSize: '0.875rem', color: 'var(--ui-color-text-secondary, #666)' }}>
                When enabled (openType = 'float'), clicking "Open sidebar" opens it as a floating overlay. When disabled, it pushes content to the right (default).

            </p>
            <p style={{ marginTop: '0.5rem', marginBottom: '0', fontSize: '0.875rem', color: 'var(--ui-color-text-secondary, #666)' }}>
                When disabled (openType = 'push'), expands displacing content (default, current behavior)

            </p>
        </div>

        {/* T059: Display current floating state */}
        <div style={{
            marginTop: '1.5rem',
            padding: '1rem',
            background: 'var(--ui-color-surface-secondary, #f5f5f5)',
            borderRadius: '8px'
        }}>
            <h3 style={{ marginTop: 0, marginBottom: '0.75rem' }}>📊 Current State </h3>
            <dl style={{ margin: 0, display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '0.5rem 1rem' }}>
                <dt style={{ fontWeight: 600 }}>Floating Mode Enabled:</dt>
                <dd style={{ margin: 0, color: floatingModeEnabled ? 'var(--ui-color-success, #4caf50)' : 'var(--ui-color-error, #f44336)' }}>
                    {floatingModeEnabled ? '✅ Yes' : '❌ No'}
                </dd>

                <dt style={{ fontWeight: 600 }}>Sidebar State:</dt>
                <dd style={{ margin: 0 }}>
                    {siderCollapsed ? '📦 Collapsed' : '📂 Expanded'}
                </dd>

                <dt style={{ fontWeight: 600 }}>Floating Active:</dt>
                <dd style={{ margin: 0, color: sidebarFloating ? 'var(--ui-color-primary, #2196f3)' : 'inherit', fontWeight: sidebarFloating ? 600 : 400 }}>
                    {sidebarFloating ? '🎯 YES - Hover preview active!' : '⚪ No'}
                </dd>

                <dt style={{ fontWeight: 600 }}>Open Type:</dt>
                <dd style={{ margin: 0 }}>
                    {sidebarOpenType === 'float' ? '🔲 Float (overlay)' : '📐 Push (displace content)'}
                </dd>

                <dt style={{ fontWeight: 600 }}>Floating Pinned:</dt>
                <dd style={{ margin: 0, color: sidebarFloatingPinned ? 'var(--ui-color-success, #4caf50)' : 'inherit', fontWeight: sidebarFloatingPinned ? 600 : 400 }}>
                    {sidebarFloatingPinned ? '📌 YES - Click-opened float!' : '⚪ No'}
                </dd>

                <dt style={{ fontWeight: 600 }}>Current Breakpoint:</dt>
                <dd style={{ margin: 0 }}>
                    {breakpoint === 'mobile' && '📱 Mobile (<768px)'}
                    {breakpoint === 'tablet' && '💻 Tablet (768-1024px)'}
                    {breakpoint === 'desktop' && '🖥️ Desktop (≥1024px)'}
                </dd>
            </dl>
        </div>

        <h3>Try These Features:</h3>
        <ol>
            <li>Click the ✕ button (top-left of sidebar) to close it, then click "☰ Open Sidebar" to open</li>
            <li>Resize your browser window to see responsive behavior</li>
            <li>On mobile, click the hamburger menu to open the drawer</li>
            <li>Press ESC to close the mobile drawer</li>
            <li>Scroll down to see the sticky topbar in action</li>
            <li><strong>Feature 009:</strong> Change the Open Type above to "float" then click "☰ Open Sidebar" to see the sidebar open as a floating overlay</li>
        </ol>

        <div style={{ height: '100vh', marginTop: '2rem', padding: '2rem', background: 'rgba(0,0,0,0.03)', borderRadius: '8px' }}>
            <h4>Scrollable Content Area</h4>
            <p>This section demonstrates that the content area scrolls independently.</p>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
            <p>Scroll down to see more content and notice how the topbar stays sticky!</p>
        </div>
    </>
    );
}
