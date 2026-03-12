import { useState, useEffect } from 'react';
import { Skeleton, Button, Divider } from '@tatians-react-ui-lib/ui';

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
  alignItems: 'flex-start',
};

const labelStyle: React.CSSProperties = {
  fontSize: '0.75rem',
  fontWeight: 600,
  color: 'var(--ui-fg-muted)',
  marginBottom: '0.5rem',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
};

// Skeleton dimension presets (inline styles — no Tailwind dependency)
const sk = {
  line:      (w: string | number = '100%') => ({ height: '1rem',   width: w,    borderRadius: '0.25rem' } as React.CSSProperties),
  lineShort: (w: string | number = '60%')  => ({ height: '0.75rem', width: w,    borderRadius: '0.25rem' } as React.CSSProperties),
  heading:   (w: string | number = '70%')  => ({ height: '1.25rem', width: w,    borderRadius: '0.25rem' } as React.CSSProperties),
  avatar:    (size = 40)                   => ({ height: size,  width: size,  borderRadius: '50%' }       as React.CSSProperties),
  block:     (h: number, r = '0.5rem')     => ({ height: h,     width: '100%', borderRadius: r }          as React.CSSProperties),
  rect:      (h: number, w: number, r = '0.5rem') => ({ height: h, width: w, borderRadius: r } as React.CSSProperties),
  circle:    (size: number)                => ({ height: size,  width: size,  borderRadius: '50%' }       as React.CSSProperties),
};

// ─── CardSkeleton sub-demo ──────────────────────────────────────────────────

function CardSkeleton({
  isLoaded,
  testIdPrefix = 'sk',
}: {
  isLoaded: boolean;
  testIdPrefix?: string;
}) {
  return (
    <div
      style={{
        padding: '1.25rem',
        border: '1px solid var(--ui-border-default)',
        borderRadius: '12px',
        width: 280,
        display: 'flex',
        flexDirection: 'column',
        gap: '0.875rem',
        background: 'var(--ui-bg-surface-raised)',
      }}
    >
      {/* Avatar + name */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <Skeleton style={sk.avatar(40)} isLoaded={isLoaded} testId={`${testIdPrefix}-avatar`}>
          <div
            style={{
              width: 40, height: 40, borderRadius: '50%',
              background: 'var(--ui-bg-muted)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 700, fontSize: '0.875rem',
            }}
          >
            TU
          </div>
        </Skeleton>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          <Skeleton style={sk.line('6rem')} isLoaded={isLoaded} testId={`${testIdPrefix}-name`}>
            <p style={{ margin: 0, fontWeight: 700, fontSize: '0.875rem' }}>Tatians UI</p>
          </Skeleton>
          <Skeleton style={sk.lineShort('4rem')} isLoaded={isLoaded} testId={`${testIdPrefix}-handle`}>
            <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--ui-fg-muted)' }}>@tatians</p>
          </Skeleton>
        </div>
      </div>

      {/* Image block */}
      <Skeleton style={sk.block(144, '0.5rem')} isLoaded={isLoaded} testId={`${testIdPrefix}-image`}>
        <div
          style={{
            height: 144,
            background: 'linear-gradient(135deg, var(--ui-bg-primary) 0%, #2BCBD4 100%)',
            borderRadius: '0.5rem',
          }}
        />
      </Skeleton>

      {/* Text lines */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
        <Skeleton style={sk.line()} isLoaded={isLoaded} testId={`${testIdPrefix}-line-1`}>
          <p style={{ margin: 0, fontSize: '0.875rem' }}>Make beautiful UI regardless of experience.</p>
        </Skeleton>
        <Skeleton style={sk.line('75%')} isLoaded={isLoaded} testId={`${testIdPrefix}-line-2`}>
          <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--ui-fg-muted)' }}>Start building today.</p>
        </Skeleton>
      </div>
    </div>
  );
}

// ─── Main demo ──────────────────────────────────────────────────────────────

export function SkeletonDemo() {
  const [isLoaded1, setIsLoaded1] = useState(false);
  const [isLoaded2, setIsLoaded2] = useState(false);

  const [autoLoaded, setAutoLoaded] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setAutoLoaded(true), 2500);
    return () => clearTimeout(t);
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>

      {/* ── 1. Estado de carga — isLoaded=false ───────────────────────── */}
      <section style={sectionStyle}>
        <h2>Estado de carga — <code>isLoaded=false</code></h2>
        <p style={{ color: 'var(--ui-fg-muted)', fontSize: '0.875rem', margin: 0 }}>
          Cuando <code>isLoaded</code> es <code>false</code> (valor por defecto), el componente
          muestra el placeholder animado y oculta los <code>children</code>.
          El atributo <code>data-loaded</code> vale <code>"false"</code>.
        </p>
        <div style={rowStyle}>
          <div>
            <p style={labelStyle}>Líneas de texto</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', width: 240 }}>
              <Skeleton style={sk.heading('75%')} testId="sk-title-loading" />
              <Skeleton style={sk.line()}         testId="sk-body-1-loading" />
              <Skeleton style={sk.line()}         testId="sk-body-2-loading" />
              <Skeleton style={sk.line('66%')}    testId="sk-body-3-loading" />
            </div>
          </div>

          <div>
            <p style={labelStyle}>Bloque</p>
            <Skeleton style={sk.rect(128, 192, '0.75rem')} testId="sk-block-loading" />
          </div>

          <div>
            <p style={labelStyle}>Avatar + etiqueta</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Skeleton style={sk.avatar(48)} testId="sk-avatar-loading" />
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
                <Skeleton style={sk.line('5rem')}    testId="sk-name-loading" />
                <Skeleton style={sk.lineShort('3.5rem')} testId="sk-sub-loading" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Divider />

      {/* ── 2. Estado cargado — isLoaded=true ─────────────────────────── */}
      <section style={sectionStyle}>
        <h2>Estado cargado — <code>isLoaded=true</code></h2>
        <p style={{ color: 'var(--ui-fg-muted)', fontSize: '0.875rem', margin: 0 }}>
          Cuando <code>isLoaded</code> es <code>true</code>, la animación se detiene y
          los <code>children</code> son visibles. El atributo pasa a <code>data-loaded="true"</code>.
        </p>
        <div style={rowStyle}>
          <div>
            <p style={labelStyle}>Contenido revelado</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', width: 240 }}>
              <Skeleton style={sk.heading('75%')} isLoaded testId="sk-title-loaded">
                <p style={{ margin: 0, fontWeight: 700 }}>Tatians UI Library</p>
              </Skeleton>
              <Skeleton style={sk.line()} isLoaded testId="sk-body-loaded">
                <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--ui-fg-muted)' }}>
                  Accessible. Customizable. Fast.
                </p>
              </Skeleton>
            </div>
          </div>
        </div>
      </section>

      <Divider />

      {/* ── 3. Toggle controlado ───────────────────────────────────────── */}
      <section style={sectionStyle}>
        <h2>Toggle controlado</h2>
        <p style={{ color: 'var(--ui-fg-muted)', fontSize: '0.875rem', margin: 0 }}>
          Alterna <code>isLoaded</code> manualmente para observar la transición
          loading → loaded y el cambio en <code>data-loaded</code>.
        </p>
        <div style={rowStyle}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <Button
                size="sm"
                color={isLoaded1 ? 'default' : 'primary'}
                onClick={() => setIsLoaded1(v => !v)}
                testId="btn-toggle-1"
              >
                {isLoaded1 ? 'Reset (loading)' : 'Cargar contenido'}
              </Button>
              <code style={{ fontSize: '0.75rem', color: 'var(--ui-fg-muted)' }}>
                data-loaded="{isLoaded1 ? 'true' : 'false'}"
              </code>
            </div>
            <CardSkeleton isLoaded={isLoaded1} testIdPrefix="sk" />
          </div>
        </div>
      </section>

      <Divider />

      {/* ── 4. Auto-carga (simula red real) ───────────────────────────── */}
      <section style={sectionStyle}>
        <h2>Auto-carga (simula red real)</h2>
        <p style={{ color: 'var(--ui-fg-muted)', fontSize: '0.875rem', margin: 0 }}>
          El contenido se revela automáticamente después de 2.5 segundos al cargar
          la página — igual que en un fetch real. Recarga la página para volver a verlo.
        </p>
        <div style={rowStyle}>
          <CardSkeleton isLoaded={autoLoaded} testIdPrefix="sk-auto" />
        </div>
      </section>

      <Divider />

      {/* ── 5. Sin children (placeholder puro) ────────────────────────── */}
      <section style={sectionStyle}>
        <h2>Sin <code>children</code></h2>
        <p style={{ color: 'var(--ui-fg-muted)', fontSize: '0.875rem', margin: 0 }}>
          Skeleton sin contenido hijo. Muestra el placeholder sin errores.
          Útil para placeholders decorativos puros.
        </p>
        <div style={rowStyle}>
          <div>
            <p style={labelStyle}>Rectángulo</p>
            <Skeleton
              style={sk.rect(80, 192, '0.5rem')}
              testId="sk-no-children-rect"
            />
          </div>
          <div>
            <p style={labelStyle}>Círculo</p>
            <Skeleton
              style={sk.circle(64)}
              testId="sk-no-children-circle"
            />
          </div>
          <div>
            <p style={labelStyle}>Línea larga</p>
            <Skeleton
              style={{ height: '1rem', width: '16rem', borderRadius: '0.25rem' }}
              testId="sk-no-children-line"
            />
          </div>
        </div>
      </section>

      <Divider />

      {/* ── 6. Múltiples instancias independientes ─────────────────────── */}
      <section style={sectionStyle}>
        <h2>Múltiples instancias independientes</h2>
        <p style={{ color: 'var(--ui-fg-muted)', fontSize: '0.875rem', margin: 0 }}>
          Cada instancia gestiona su estado de forma independiente.
          Carga cada columna por separado.
        </p>

        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
          <Button size="sm" onClick={() => setIsLoaded1(v => !v)} testId="btn-toggle-col1">
            {isLoaded1 ? 'Reset col 1' : 'Cargar col 1'}
          </Button>
          <Button size="sm" color="secondary" onClick={() => setIsLoaded2(v => !v)} testId="btn-toggle-col2">
            {isLoaded2 ? 'Reset col 2' : 'Cargar col 2'}
          </Button>
        </div>

        <div style={rowStyle}>
          {[
            { loaded: isLoaded1, testId: 'sk-multi-1', label: 'Columna 1', text: 'Primer artículo' },
            { loaded: isLoaded2, testId: 'sk-multi-2', label: 'Columna 2', text: 'Segundo artículo' },
            { loaded: false,     testId: 'sk-multi-3', label: 'Columna 3 (siempre loading)', text: '' },
          ].map(({ loaded, testId, label, text }) => (
            <div key={testId} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', width: 180 }}>
              <p style={labelStyle}>{label}</p>
              <Skeleton style={sk.line()} isLoaded={loaded} testId={testId}>
                <p style={{ margin: 0, fontSize: '0.875rem' }}>{text}</p>
              </Skeleton>
              <Skeleton style={sk.lineShort('75%')} isLoaded={loaded}>
                <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--ui-fg-muted)' }}>Subtítulo</p>
              </Skeleton>
              <Skeleton style={sk.block(64, '0.5rem')} isLoaded={loaded}>
                <div style={{ height: 64, background: 'var(--ui-bg-muted)', borderRadius: '0.5rem' }} />
              </Skeleton>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
