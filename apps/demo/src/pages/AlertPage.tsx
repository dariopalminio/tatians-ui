import { AlertDemo } from '../components_demo/AlertDemo';

export function AlertPage() {
  return (
    <div style={{ padding: '2rem', maxWidth: '800px' }}>
      <h1 style={{ marginBottom: '0.5rem' }}>Alert</h1>
      <p style={{ color: 'var(--ui-fg-muted)', marginBottom: '2rem' }}>
        Temporary notifications providing concise information about an action or event.
        Supports color variants, visual styles, visibility control, and slot customization.
      </p>
      <AlertDemo />
    </div>
  );
}
