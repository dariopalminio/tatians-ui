import { CardDemo } from '../components/CardDemo';

export function CardPage() {
  return (
    <div style={{ padding: '2rem', maxWidth: '900px' }}>
      <h1 style={{ marginBottom: '0.5rem' }}>Card</h1>
      <p style={{ color: 'var(--ui-fg-muted)', marginBottom: '2rem' }}>
        Flexible container for content with composable slots (header, body, footer).
        Supports backdrop blur, pressable/interactive mode and full interaction state attributes.
      </p>
      <CardDemo />
    </div>
  );
}
