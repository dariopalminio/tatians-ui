import { LinkDemo } from '../components/LinkDemo';

export function LinkPage() {
  return (
    <div style={{ padding: '2rem', maxWidth: '860px' }}>
      <h1 style={{ marginBottom: '0.5rem' }}>Link</h1>
      <p style={{ color: 'var(--ui-fg-muted)', marginBottom: '2rem', fontSize: '0.9375rem' }}>
        Componente polimórfico para navegación. Renderiza un <code>&lt;a&gt;</code> semántico
        por defecto, con soporte de variantes de color, tamaño, subrayado, apertura externa
        y modo bloque. Acepta un componente de router externo mediante la prop <code>as</code>.
      </p>
      <LinkDemo />
    </div>
  );
}
