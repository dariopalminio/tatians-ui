import { CodeDemo } from '../components/CodeDemo';

export function CodePage() {
  return (
    <div style={{ padding: '2rem', maxWidth: '860px' }}>
      <h1 style={{ marginBottom: '0.5rem' }}>Code</h1>
      <p style={{ color: 'var(--ui-fg-muted)', marginBottom: '2rem', fontSize: '0.9375rem' }}>
        Componente para presentar fragmentos de código en línea con estilo consistente.
        Renderiza un elemento <code>&lt;code&gt;</code> semántico con fuente monospace,
        fondo diferenciado y radio de borde configurable.
      </p>
      <CodeDemo />
    </div>
  );
}
