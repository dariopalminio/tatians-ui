import { Spinner, Divider } from '@tatians-react-ui-lib/ui';

// ─── Shared style helpers ───────────────────────────────────────────────────

const sectionStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
};

const rowStyle: React.CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: '1.5rem',
  alignItems: 'center',
};

const labelStyle: React.CSSProperties = {
  fontSize: '0.75rem',
  fontWeight: 600,
  color: 'var(--ui-fg-muted)',
  marginBottom: '0.5rem',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
};

// ─── Main demo ──────────────────────────────────────────────────────────────

export function SpinnerDemo() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>

      {/* ── 1. Default ──────────────────────────────────────────────────── */}
      <section style={sectionStyle}>
        <h2>Default</h2>
        <p style={{ color: 'var(--ui-fg-muted)', fontSize: '0.875rem', margin: 0 }}>
          Sin props, el spinner usa <code>size="md"</code>, <code>color="default"</code>
          y <code>aria-label="Cargando"</code>.
        </p>
        <div style={rowStyle}>
          <Spinner testId="spinner-default" />
        </div>
      </section>

      <Divider />

      {/* ── 2. Custom className ─────────────────────────────────────────── */}
      <section style={sectionStyle}>
        <h2>Custom <code>className</code></h2>
        <p style={{ color: 'var(--ui-fg-muted)', fontSize: '0.875rem', margin: 0 }}>
          Una clase adicional se añade al elemento raíz sin eliminar las clases BEM base.
        </p>
        <div style={rowStyle}>
          <Spinner className="custom-loader" testId="spinner-custom-class" />
        </div>
      </section>

      <Divider />

      {/* ── 3. Sizes ─────────────────────────────────────────────────────── */}
      <section style={sectionStyle}>
        <h2>Tamaños</h2>
        <p style={{ color: 'var(--ui-fg-muted)', fontSize: '0.875rem', margin: 0 }}>
          Variantes <code>size</code>: <code>sm</code>, <code>md</code>, <code>lg</code>.
        </p>
        <div style={rowStyle}>
          <div>
            <p style={labelStyle}>sm</p>
            <Spinner size="sm" testId="spinner-size-sm" />
          </div>
          <div>
            <p style={labelStyle}>md</p>
            <Spinner size="md" testId="spinner-size-md" />
          </div>
          <div>
            <p style={labelStyle}>lg</p>
            <Spinner size="lg" testId="spinner-size-lg" />
          </div>
        </div>
      </section>

      <Divider />

      {/* ── 4. Colors ────────────────────────────────────────────────────── */}
      <section style={sectionStyle}>
        <h2>Colores</h2>
        <p style={{ color: 'var(--ui-fg-muted)', fontSize: '0.875rem', margin: 0 }}>
          Variantes <code>color</code>: <code>default</code>, <code>primary</code>,{' '}
          <code>secondary</code>, <code>warning</code>, <code>danger</code>, <code>success</code>.
        </p>
        <div style={rowStyle}>
          <div>
            <p style={labelStyle}>default</p>
            <Spinner color="default" testId="spinner-color-default" />
          </div>
          <div>
            <p style={labelStyle}>primary</p>
            <Spinner color="primary" testId="spinner-color-primary" />
          </div>
          <div>
            <p style={labelStyle}>secondary</p>
            <Spinner color="secondary" testId="spinner-color-secondary" />
          </div>
          <div>
            <p style={labelStyle}>warning</p>
            <Spinner color="warning" testId="spinner-color-warning" />
          </div>
          <div>
            <p style={labelStyle}>danger</p>
            <Spinner color="danger" testId="spinner-color-danger" />
          </div>
          <div>
            <p style={labelStyle}>success</p>
            <Spinner color="success" testId="spinner-color-success" />
          </div>
        </div>
      </section>

      <Divider />

      {/* ── 5. Custom aria-label ─────────────────────────────────────────── */}
      <section style={sectionStyle}>
        <h2>Etiqueta accesible personalizada</h2>
        <p style={{ color: 'var(--ui-fg-muted)', fontSize: '0.875rem', margin: 0 }}>
          La prop <code>ariaLabel</code> permite personalizar el texto anunciado por
          lectores de pantalla.
        </p>
        <div style={rowStyle}>
          <Spinner ariaLabel="Loading data" testId="spinner-custom-aria-label" />
        </div>
      </section>

    </div>
  );
}
