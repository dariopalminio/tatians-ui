import { Code, Divider } from '@tatians-react-ui-lib/ui';

// ─── Shared style helpers ────────────────────────────────────────────────────

const sectionStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
};

const labelStyle: React.CSSProperties = {
  fontSize: '0.75rem',
  fontWeight: 600,
  color: 'var(--ui-fg-muted)',
  marginBottom: '0.5rem',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
};

const rowStyle: React.CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: '1.5rem',
  alignItems: 'flex-start',
};

// ─── Main demo ───────────────────────────────────────────────────────────────

export function CodeDemo() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>

      {/* ── 1. Uso en línea básico ─────────────────────────────────────── */}
      <section style={sectionStyle}>
        <h2>Uso en línea</h2>
        <p style={{ color: 'var(--ui-fg-muted)', fontSize: '0.875rem', margin: 0 }}>
          <code>Code</code> se renderiza como elemento <code>&lt;code&gt;</code> semántico
          en línea dentro de texto, conservando el flujo de lectura.
        </p>
        <div style={{ lineHeight: 1.8, fontSize: '0.9375rem' }}>
          <p style={{ margin: '0 0 0.75rem' }}>
            Instala la librería con <Code testId="demo-install">npm install @tatians-react-ui-lib/ui</Code> y luego
            importa los componentes que necesites.
          </p>
          <p style={{ margin: '0 0 0.75rem' }}>
            Usa <Code testId="demo-prop">isLoaded={'{'}<span>true</span>{'}'}</Code> para revelar el contenido,
            o <Code testId="demo-prop-false">isLoaded={'{'}<span>false</span>{'}'}</Code> para
            mostrar el placeholder animado.
          </p>
          <p style={{ margin: 0 }}>
            El componente acepta <Code testId="demo-children">children</Code>,{' '}
            <Code testId="demo-radius-prop">radius</Code> y{' '}
            <Code testId="demo-testid-prop">testId</Code> como props.
          </p>
        </div>
      </section>

      <Divider />

      {/* ── 2. Variantes de radius ─────────────────────────────────────── */}
      <section style={sectionStyle}>
        <h2>Variantes de <code>radius</code></h2>
        <p style={{ color: 'var(--ui-fg-muted)', fontSize: '0.875rem', margin: 0 }}>
          El prop <code>radius</code> controla el borde redondeado. El valor por defecto es <code>md</code>.
        </p>
        <div style={rowStyle}>
          {(['none', 'sm', 'md', 'lg', 'full'] as const).map((r) => (
            <div key={r}>
              <p style={labelStyle}>{r}</p>
              <Code radius={r} testId={`demo-radius-${r}`}>{`radius="${r}"`}</Code>
            </div>
          ))}
        </div>
      </section>

      <Divider />

      {/* ── 3. Caracteres especiales ───────────────────────────────────── */}
      <section style={sectionStyle}>
        <h2>Caracteres especiales</h2>
        <p style={{ color: 'var(--ui-fg-muted)', fontSize: '0.875rem', margin: 0 }}>
          El contenido se muestra como texto literal, incluyendo llaves, corchetes y símbolos.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <p style={{ margin: 0, lineHeight: 1.8 }}>
            Objeto: <Code testId="demo-special-obj">{"{ key: 'value', count: 42 }"}</Code>
          </p>
          <p style={{ margin: 0, lineHeight: 1.8 }}>
            JSX: <Code testId="demo-special-jsx">{'<Component prop="value" />'}</Code>
          </p>
          <p style={{ margin: 0, lineHeight: 1.8 }}>
            Arrow function: <Code testId="demo-special-arrow">{'(x) => x * 2'}</Code>
          </p>
          <p style={{ margin: 0, lineHeight: 1.8 }}>
            Vacío (sin children): <Code testId="demo-empty" />
          </p>
        </div>
      </section>

      <Divider />

      {/* ── 4. Múltiples instancias en línea ──────────────────────────── */}
      <section style={sectionStyle}>
        <h2>Múltiples instancias en línea</h2>
        <p style={{ color: 'var(--ui-fg-muted)', fontSize: '0.875rem', margin: 0 }}>
          Varias instancias de <code>Code</code> en la misma línea mantienen
          espaciado y legibilidad adecuada.
        </p>
        <div style={{ lineHeight: 2, fontSize: '0.9375rem' }}>
          <p style={{ margin: '0 0 0.75rem' }}>
            Importa <Code testId="demo-multi-1">Card</Code>,{' '}
            <Code testId="demo-multi-2">CardHeader</Code>,{' '}
            <Code testId="demo-multi-3">CardBody</Code> y{' '}
            <Code testId="demo-multi-4">CardFooter</Code> desde{' '}
            <Code testId="demo-multi-5">@tatians-react-ui-lib/ui</Code>.
          </p>
          <p style={{ margin: 0 }}>
            Combina con <Code testId="demo-multi-a">Skeleton</Code>,{' '}
            <Code testId="demo-multi-b">Button</Code>,{' '}
            <Code testId="demo-multi-c">Input</Code> y{' '}
            <Code testId="demo-multi-d">Alert</Code> para construir interfaces completas.
          </p>
        </div>
      </section>

    </div>
  );
}
