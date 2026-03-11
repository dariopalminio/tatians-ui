import { useState, useEffect } from 'react';
import { Skeleton, Button, Divider } from '@tatians-react-ui-lib/ui';

// ─── Helpers ───────────────────────────────────────────────────────────────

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

// ─── Subcomponents ─────────────────────────────────────────────────────────

function CardSkeleton({ isLoaded }: { isLoaded: boolean }) {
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
      {/* Avatar + name row */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <Skeleton
          className="h-10 w-10 rounded-full"
          isLoaded={isLoaded}
          testId="sk-avatar"
        >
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
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          <Skeleton className="h-4 w-24 rounded" isLoaded={isLoaded} testId="sk-name">
            <p style={{ margin: 0, fontWeight: 700, fontSize: '0.875rem' }}>Tatians UI</p>
          </Skeleton>
          <Skeleton className="h-3 w-16 rounded" isLoaded={isLoaded} testId="sk-handle">
            <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--ui-fg-muted)' }}>@tatians</p>
          </Skeleton>
        </div>
      </div>

      {/* Image block */}
      <Skeleton className="h-36 w-full rounded-lg" isLoaded={isLoaded} testId="sk-image">
        <div
          style={{
            height: 144,
            background: 'linear-gradient(135deg, var(--ui-bg-primary) 0%, #2BCBD4 100%)',
            borderRadius: '8px',
          }}
        />
      </Skeleton>

      {/* Text lines */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
        <Skeleton className="h-4 w-full rounded" isLoaded={isLoaded} testId="sk-line-1">
          <p style={{ margin: 0, fontSize: '0.875rem' }}>Make beautiful UI regardless of experience.</p>
        </Skeleton>
        <Skeleton className="h-4 w-3/4 rounded" isLoaded={isLoaded} testId="sk-line-2">
          <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--ui-fg-muted)' }}>Start building today.</p>
        </Skeleton>
      </div>
    </div>
  );
}

// ─── Main component ─────────────────────────────────────────────────────────

export function SkeletonDemo() {
  // Controlled toggle for interactive demos
  const [isLoaded1, setIsLoaded1] = useState(false);
  const [isLoaded2, setIsLoaded2] = useState(false);

  // Auto-load demo (simulates real network delay)
  const [autoLoaded, setAutoLoaded] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setAutoLoaded(true), 2500);
    return () => clearTimeout(t);
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>

      {/* ── 1. isLoaded=false (loading state) ─────────────────────────── */}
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
              <Skeleton className="h-5 w-3/4 rounded" testId="sk-title-loading" />
              <Skeleton className="h-4 w-full rounded" testId="sk-body-1-loading" />
              <Skeleton className="h-4 w-full rounded" testId="sk-body-2-loading" />
              <Skeleton className="h-4 w-2/3 rounded" testId="sk-body-3-loading" />
            </div>
          </div>

          <div>
            <p style={labelStyle}>Bloque</p>
            <Skeleton className="h-32 w-48 rounded-xl" testId="sk-block-loading" />
          </div>

          <div>
            <p style={labelStyle}>Avatar + etiqueta</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Skeleton className="h-12 w-12 rounded-full" testId="sk-avatar-loading" />
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
                <Skeleton className="h-4 w-20 rounded" testId="sk-name-loading" />
                <Skeleton className="h-3 w-14 rounded" testId="sk-sub-loading" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Divider />

      {/* ── 2. isLoaded=true (loaded state) ───────────────────────────── */}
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
              <Skeleton className="h-5 w-3/4 rounded" isLoaded testId="sk-title-loaded">
                <p style={{ margin: 0, fontWeight: 700 }}>Tatians UI Library</p>
              </Skeleton>
              <Skeleton className="h-4 w-full rounded" isLoaded testId="sk-body-loaded">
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
            <CardSkeleton isLoaded={isLoaded1} />
          </div>
        </div>
      </section>

      <Divider />

      {/* ── 4. Auto-load (simula red real) ────────────────────────────── */}
      <section style={sectionStyle}>
        <h2>Auto-carga (simula red real)</h2>
        <p style={{ color: 'var(--ui-fg-muted)', fontSize: '0.875rem', margin: 0 }}>
          El contenido se revela automáticamente después de 2.5 segundos al cargar
          la página — igual que en un fetch real. Recarga la página para volver a verlo.
        </p>
        <div style={rowStyle}>
          <CardSkeleton isLoaded={autoLoaded} />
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
            <Skeleton className="h-20 w-48 rounded-lg" testId="sk-no-children-rect" />
          </div>
          <div>
            <p style={labelStyle}>Círculo</p>
            <Skeleton className="h-16 w-16 rounded-full" testId="sk-no-children-circle" />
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
              <Skeleton className="h-4 w-full rounded" isLoaded={loaded} testId={testId}>
                <p style={{ margin: 0, fontSize: '0.875rem' }}>{text}</p>
              </Skeleton>
              <Skeleton className="h-3 w-3/4 rounded" isLoaded={loaded}>
                <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--ui-fg-muted)' }}>Subtítulo</p>
              </Skeleton>
              <Skeleton className="h-16 w-full rounded-lg" isLoaded={loaded}>
                <div style={{ height: 64, background: 'var(--ui-bg-muted)', borderRadius: 8 }} />
              </Skeleton>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
