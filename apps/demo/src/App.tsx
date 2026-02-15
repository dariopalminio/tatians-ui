import { ThemeToggle, useTheme } from "@tatians-react-ui-lib/ui";
import { ButtonDemo } from "./components/ButtonDemo";
import { ButtonGroupDemo } from "./components/ButtonGroupDemo";
import { MenuBarIconDemo } from "./components/MenuBarIconDemo";
import { InputDemo } from "./components/InputDemo";

function ThemeInfo() {
  const { theme } = useTheme();
  return (
    <p style={{ fontSize: "var(--ui-font-size-sm)", color: "var(--ui-fg-muted)" }}>
      Current theme: <strong>{theme}</strong>
    </p>
  );
}

function App() {
  return (
    <div style={{ padding: "2rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1>Demo App — Tatians React UI Library</h1>
        <ThemeToggle />
      </div>

      <ThemeInfo />

      <p>Aplicacion que consume la libreria @tatians-react-ui-lib.</p>

      <ButtonDemo />
      
      <ButtonGroupDemo />
      
      <MenuBarIconDemo />
      
      <InputDemo />
    </div>
  );
}

export default App;
