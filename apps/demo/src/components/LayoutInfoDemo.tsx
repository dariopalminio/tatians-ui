/**
 * Layout Demo Component
 * 
 * Demonstrates the complete layout system with all components.
 * 
 * Feature: 007-layout-system
 * Feature: 008-sidebar-hybrid-mode (T058, T059)
 */

import { Card, CardBody, CardHeader, useLayoutContext } from '@tatians-react-ui-lib/ui';

export function LayoutInfoDemo() {
    // Access layout context to display current sidebar mode state
    const {
        breakpoint,
        sidebarMode,
        sidebarOpen,
        sidebarExpanded,
    } = useLayoutContext();

    const isIconMode = sidebarMode === 'icon';

    return (<>
        <h2>Welcome to the Layout System!</h2>
        <p>This demo showcases the complete layout system with:</p>
        <ul>
            <li><strong>Collapsible Sidebar</strong>: Click the ✕ button at the top-left to close, then click "☰ Open Sidebar" to open</li>
            <li><strong>Sidebar Modes</strong>: Choose between <code>push</code>, <code>overlay</code>, <code>icon</code> and <code>none</code></li>
            <li><strong>Mobile Drawer</strong>: Resize your window below 768px to see the sidebar become a drawer</li>
            <li><strong>Sticky Topbar</strong>: Scroll down to see the header stay in place</li>
            <li><strong>Responsive Breakpoints</strong>: Mobile (&lt;768px), Tablet (768-1024px), Desktop (≥1024px)</li>
            <li><strong>Theme Integration</strong>: Works with light/dark mode automatically</li>
        </ul>

        {/* T059: Display current sidebar state */}


        <Card  testId="card-header-body">
            <CardHeader>
                <p style={{ fontWeight: 700, margin: 0 }}>📊 Current State</p>
            </CardHeader>
            <CardBody>
                <dl style={{ margin: 0, display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '0.5rem 1rem' }}>
                    <dt style={{ fontWeight: 600 }}>Sidebar Mode:</dt>
                    <dd style={{ margin: 0 }}>{sidebarMode}</dd>

                    <dt style={{ fontWeight: 600 }}>Sidebar State:</dt>
                    <dd style={{ margin: 0 }}>
                        {isIconMode
                            ? (sidebarOpen ? '📂 Pinned Expanded' : '🧱 Compact (icons visible)')
                            : (sidebarOpen ? '📂 Open' : '📦 Closed')}
                    </dd>

                    <dt style={{ fontWeight: 600 }}>Temporarily Expanded:</dt>
                    <dd style={{ margin: 0 }}>
                        {sidebarExpanded ? '✅ Yes' : '⚪ No'}
                    </dd>

                    {isIconMode && (
                        <>
                            <dt style={{ fontWeight: 600 }}>Permanently Expanded:</dt>
                            <dd style={{ margin: 0 }}>{sidebarOpen ? '✅ Yes' : '⚪ No'}</dd>
                        </>
                    )}

                    <dt style={{ fontWeight: 600 }}>Current Breakpoint:</dt>
                    <dd style={{ margin: 0 }}>
                        {breakpoint === 'mobile' && '📱 Mobile (<768px)'}
                        {breakpoint === 'tablet' && '💻 Tablet (768-1024px)'}
                        {breakpoint === 'desktop' && '🖥️ Desktop (≥1024px)'}
                    </dd>
                </dl>


            </CardBody>
        </Card>



        <h3>Try These Features:</h3>
        <ol>
            <li>Click the ✕ button (top-left of sidebar) to close it, then click "☰ Open Sidebar" to open</li>
            <li>Resize your browser window to see responsive behavior</li>
            <li>On mobile, click the hamburger menu to open the drawer</li>
            <li>Press ESC to close the mobile drawer</li>
            <li>Scroll down to see the sticky topbar in action</li>
            <li>Try the <code>icon</code> mode to see hover/focus expansion behavior</li>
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
