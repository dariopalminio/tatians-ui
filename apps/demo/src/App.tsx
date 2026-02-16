import { useState } from 'react';
import { ThemeToggle, useTheme } from "@tatians-react-ui-lib/ui";
import { ButtonDemo } from "./components/ButtonDemo";
import { ButtonGroupDemo } from "./components/ButtonGroupDemo";
import { MenuBarIconDemo } from "./components/MenuBarIconDemo";
import { InputDemo } from "./components/InputDemo";
import { LayoutInfoDemo } from "./components/LayoutInfoDemo";
import { AppLayout, Sidebar, Topbar, Content, Footer } from '@tatians-react-ui-lib/ui';

function ThemeInfo() {
  const { theme } = useTheme();
  return (
    <p style={{ fontSize: "var(--ui-font-size-sm)", color: "var(--ui-fg-muted)" }}>
      Current theme: <strong>{theme}</strong>
    </p>
  );
}

function App() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(true);
  return (
    <>
      <AppLayout hasSider testId="demo-layout">
        <Sidebar
          collapsible
          collapsed={sidebarCollapsed}
          onCollapse={setSidebarCollapsed}
          aria-label="Demo navigation"
        >
          <nav>
            <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem' }}>Navigation</h3>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ marginBottom: '0.5rem' }}>
                <a href="#home" style={{ color: 'inherit', textDecoration: 'none' }}>🏠 Layout</a>
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                <a href="#about" style={{ color: 'inherit', textDecoration: 'none' }}>ℹ️ Theme Info</a>
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                <a href="#services" style={{ color: 'inherit', textDecoration: 'none' }}>⚙️ Button</a>
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                <a href="#services" style={{ color: 'inherit', textDecoration: 'none' }}>⚙️ Button Group</a>
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                <a href="#services" style={{ color: 'inherit', textDecoration: 'none' }}>⚙️ Icons Components</a>
              </li>
            </ul>
          </nav>
        </Sidebar>

        <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
          <Topbar sticky>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
              <div style={{ display: 'flex', gap: '1rem' }}>
                {/* Topbar now handles the Open Sidebar button automatically */}
              </div>
              <h1 style={{ margin: 0, fontSize: '1.5rem' }}>Top bar</h1>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <ThemeToggle />
              </div>
            </div>
          </Topbar>

          <Content padding="lg">
            <LayoutInfoDemo />
          </Content>

          <Footer>
            <span>© 2026 Tatians React UI Library</span>
            <span>•</span>
            <a href="#privacy" style={{ color: 'inherit' }}>Privacy</a>
            <span>•</span>
            <a href="#terms" style={{ color: 'inherit' }}>Terms</a>
          </Footer>
        </div>
      </AppLayout>



      <div style={{ padding: "2rem", borderTop: "2px solid var(--ui-bg-secondary)" }}>


        <ThemeInfo />

        <p>Aplicacion que consume la libreria @tatians-react-ui-lib.</p>

        <ButtonDemo />

        <ButtonGroupDemo />

        <MenuBarIconDemo />

        <InputDemo />
      </div>
    </>
  );
}

export default App;
