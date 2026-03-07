import { useTheme } from "@tatians-react-ui-lib/ui";
import { ThemePaletteDemo } from "../components_demo/ThemePaletteDemo";

export function ThemePage() {
  const { theme } = useTheme();
  
  return (
    <div>
      <h2>Theme Information</h2>
      <p style={{ fontSize: "var(--ui-font-size-md)", color: "var(--ui-fg-muted)" }}>
        Current theme: <strong>{theme}</strong>
      </p>
      <p>Toggle between light and dark mode using the button in the top bar.</p>
      
      <h3>Theme System Features</h3>
      <ul>
        <li>Automatic dark mode detection based on system preferences</li>
        <li>Manual theme toggle with persistent storage</li>
        <li>Smooth transitions between themes</li>
        <li>CSS variables for easy customization</li>
        <li>Support for custom theme colors</li>
      </ul>

      <ThemePaletteDemo />
    </div>
  );
}
