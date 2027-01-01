import { BadgeDemo } from '../components/BadgeDemo';

export function BadgePage() {
  return (
    <div style={{ padding: '2rem', maxWidth: '800px' }}>
      <h1 style={{ marginBottom: '0.5rem' }}>Badge</h1>
      <p style={{ color: 'var(--ui-fg-muted)', marginBottom: '2rem' }}>
        Indicador superpuesto a otro elemento, como un ícono, un avatar o un botón. Comunica de un
        vistazo un conteo, un texto corto o un estado.
      </p>
      <BadgeDemo />
    </div>
  );
}
