import { useState } from 'react';
import { Link, Divider, Button } from '@tatians-react-ui-lib/ui';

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

export function LinkDemo() {
  const [underline, setUnderline] = useState<'none' | 'hover' | 'always' | 'active' | 'focus'>('hover');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>

      {/* ── 1. Uso básico ────────────────────────────────────────────── */}
      <section style={sectionStyle}>
        <h2>Uso básico</h2>
        <p style={{ color: 'var(--ui-fg-muted)', fontSize: '0.875rem', margin: 0 }}>
          <code>Link</code> renderiza un elemento <code>&lt;a&gt;</code> semántico
          dentro de texto con estilo de enlace diferenciado.
        </p>
        <p style={{ lineHeight: 1.8 }}>
          Consulta la{' '}
          <Link href="/docs" testId="demo-basic-internal">documentación</Link>{' '}
          o visita{' '}
          <Link href="https://github.com" isExternal showAnchorIcon testId="demo-basic-external">
            GitHub
          </Link>{' '}
          para más información.
        </p>
      </section>

      <Divider />

      {/* ── 2. Colores ───────────────────────────────────────────────── */}
      <section style={sectionStyle}>
        <h2>Variantes de <code>color</code></h2>
        <p style={{ color: 'var(--ui-fg-muted)', fontSize: '0.875rem', margin: 0 }}>
          Seis variantes de color semántico. El valor por defecto es <code>primary</code>.
        </p>
        <div style={rowStyle}>
          {(['foreground', 'primary', 'secondary', 'success', 'warning', 'danger'] as const).map((c) => (
            <div key={c}>
              <p style={labelStyle}>{c}</p>
              <Link href="/" color={c} underline="always" testId={`demo-color-${c}`}>
                {c} link
              </Link>
            </div>
          ))}
        </div>
      </section>

      <Divider />

      {/* ── 3. Tamaños ───────────────────────────────────────────────── */}
      <section style={sectionStyle}>
        <h2>Variantes de <code>size</code></h2>
        <div style={rowStyle}>
          {(['sm', 'md', 'lg'] as const).map((s) => (
            <div key={s}>
              <p style={labelStyle}>{s}</p>
              <Link href="/" size={s} underline="always" testId={`demo-size-${s}`}>
                Enlace tamaño {s}
              </Link>
            </div>
          ))}
        </div>
      </section>

      <Divider />

      {/* ── 4. Underline ─────────────────────────────────────────────── */}
      <section style={sectionStyle}>
        <h2>Modos de <code>underline</code></h2>
        <p style={{ color: 'var(--ui-fg-muted)', fontSize: '0.875rem', margin: 0 }}>
          Controla cuándo se muestra el subrayado. El valor por defecto es <code>hover</code>.
        </p>
        <div style={rowStyle}>
          {(['none', 'hover', 'always', 'active', 'focus'] as const).map((u) => (
            <div key={u}>
              <p style={labelStyle}>{u}</p>
              <Link href="/" underline={u} testId={`demo-underline-${u}`}>
                underline="{u}"
              </Link>
            </div>
          ))}
        </div>

        {/* Toggle dinámico */}
        <div style={{ marginTop: '0.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--ui-fg-muted)' }}>
            Toggle dinámico — cambia <code>underline</code> en tiempo real:
          </p>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {(['none', 'hover', 'always', 'active', 'focus'] as const).map((u) => (
              <Button
                key={u}
                size="sm"
                color={underline === u ? 'primary' : 'default'}
                onClick={() => setUnderline(u)}
                testId={`btn-underline-${u}`}
              >
                {u}
              </Button>
            ))}
          </div>
          <Link href="/" underline={underline} testId="demo-underline-dynamic">
            Enlace con underline="{underline}"
          </Link>
        </div>
      </section>

      <Divider />

      {/* ── 5. isExternal ────────────────────────────────────────────── */}
      <section style={sectionStyle}>
        <h2><code>isExternal</code></h2>
        <p style={{ color: 'var(--ui-fg-muted)', fontSize: '0.875rem', margin: 0 }}>
          Abre en nueva pestaña con <code>target="_blank"</code> y
          <code>rel="noopener noreferrer"</code>. No aplica si <code>href</code> está ausente.
        </p>
        <div style={rowStyle}>
          <div>
            <p style={labelStyle}>Con href válido</p>
            <Link href="https://github.com" isExternal showAnchorIcon testId="demo-external-valid">
              Abrir en GitHub
            </Link>
          </div>
          <div>
            <p style={labelStyle}>Sin href (sin efecto)</p>
            <Link isExternal showAnchorIcon testId="demo-external-no-href">
              Sin destino
            </Link>
          </div>
        </div>
      </section>

      <Divider />

      {/* ── 6. isDisabled ────────────────────────────────────────────── */}
      <section style={sectionStyle}>
        <h2><code>isDisabled</code></h2>
        <p style={{ color: 'var(--ui-fg-muted)', fontSize: '0.875rem', margin: 0 }}>
          Bloquea la navegación e interacción. Toma precedencia sobre <code>isExternal</code>.
        </p>
        <div style={rowStyle}>
          <div>
            <p style={labelStyle}>Activo</p>
            <Link href="/admin" testId="demo-enabled">Área de Admin</Link>
          </div>
          <div>
            <p style={labelStyle}>Disabled</p>
            <Link href="/admin" isDisabled testId="demo-disabled">Área de Admin</Link>
          </div>
          <div>
            <p style={labelStyle}>External + Disabled</p>
            <Link href="https://github.com" isExternal isDisabled showAnchorIcon testId="demo-ext-disabled">
              GitHub (bloqueado)
            </Link>
          </div>
        </div>
      </section>

      <Divider />

      {/* ── 7. isBlock ───────────────────────────────────────────────── */}
      <section style={sectionStyle}>
        <h2><code>isBlock</code></h2>
        <p style={{ color: 'var(--ui-fg-muted)', fontSize: '0.875rem', margin: 0 }}>
          Renderiza como elemento de bloque con efecto de desplazamiento al hacer hover.
        </p>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '0.25rem',
            border: '1px solid var(--ui-border-default)',
            borderRadius: 8,
            padding: '0.75rem',
            maxWidth: 320,
          }}
        >
          <Link href="/docs" isBlock underline="none" testId="demo-block-1">Documentación</Link>
          <Link href="/components" isBlock underline="none" color="secondary" testId="demo-block-2">Componentes</Link>
          <Link href="/changelog" isBlock underline="none" color="foreground" testId="demo-block-3">Changelog</Link>
        </div>
      </section>

      <Divider />

      {/* ── 8. Polimorfismo con `as` ──────────────────────────────────── */}
      <section style={sectionStyle}>
        <h2>Prop <code>as</code> — host polimórfico</h2>
        <p style={{ color: 'var(--ui-fg-muted)', fontSize: '0.875rem', margin: 0 }}>
          Inyecta el componente de navegación del router sin perder estilos ni variantes.
        </p>
        <div style={rowStyle}>
          <div>
            <p style={labelStyle}>Default (&lt;a&gt;)</p>
            <Link href="/default" testId="demo-as-anchor">Enlace nativo</Link>
          </div>
          <div>
            <p style={labelStyle}>as="span"</p>
            <Link as="span" color="secondary" underline="always" testId="demo-as-span" style={{ cursor: 'pointer' }}>
              Span host
            </Link>
          </div>
          <div>
            <p style={labelStyle}>as="button"</p>
            <Link
              as="button"
              color="success"
              underline="hover"
              testId="demo-as-button"
              style={{ background: 'none', border: 'none', padding: 0, font: 'inherit', cursor: 'pointer' }}
            >
              Button host
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
