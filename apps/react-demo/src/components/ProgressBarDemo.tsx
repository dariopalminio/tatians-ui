import { useState } from 'react';
import { Button, Divider, ProgressBar } from '@tatians-react-ui-lib/ui';

// ─── Shared style helpers ───────────────────────────────────────────────────

const sectionStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
};

const stackStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1.25rem',
  maxWidth: '480px',
};

const labelStyle: React.CSSProperties = {
  fontSize: '0.75rem',
  fontWeight: 600,
  color: 'var(--ui-fg-muted)',
  marginBottom: '0.5rem',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
};

const descriptionStyle: React.CSSProperties = {
  color: 'var(--ui-fg-muted)',
  fontSize: '0.875rem',
  margin: 0,
};

const SIZES = ['sm', 'md', 'lg'] as const;
const COLORS = ['default', 'primary', 'secondary', 'warning', 'danger', 'success'] as const;

/** Step applied by the interactive demo on every click. */
const STEP = 20;

// ─── Interactive example ────────────────────────────────────────────────────

function InteractiveProgressBar() {
  const [value, setValue] = useState(20);

  const increase = () => setValue((current) => Math.min(100, current + STEP));

  return (
    <div style={stackStyle}>
      <ProgressBar
        value={value}
        size="md"
        color="primary"
        aria-label="Progreso interactivo"
        testId="progress-bar-interactive"
      >
        <ProgressBar.Track>
          <ProgressBar.Fill />
        </ProgressBar.Track>
        <ProgressBar.Output />
      </ProgressBar>
      <div>
        <Button
          color="primary"
          size="sm"
          onClick={increase}
          testId="progress-bar-interactive-increase"
        >
          Aumentar {STEP}%
        </Button>
      </div>
    </div>
  );
}

// ─── Main demo ──────────────────────────────────────────────────────────────

export function ProgressBarDemo() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>

      {/* ── 1. Full anatomy ──────────────────────────────────────────────── */}
      <section style={sectionStyle}>
        <h2>Anatomía completa</h2>
        <p style={descriptionStyle}>
          <code>ProgressBar</code> + <code>Track</code> + <code>Fill</code> +{' '}
          <code>Output</code>. Con <code>value=60</code> el relleno ocupa el 60% del carril
          y el <code>Output</code> muestra <code>60%</code>.
        </p>
        <div style={stackStyle}>
          <ProgressBar
            value={60}
            size="md"
            color="primary"
            aria-label="Progreso de la operación"
            testId="progress-bar-anatomy"
          >
            <ProgressBar.Track>
              <ProgressBar.Fill />
            </ProgressBar.Track>
            <ProgressBar.Output />
          </ProgressBar>
        </div>
      </section>

      <Divider />

      {/* ── 2. Accessible name without visible label ─────────────────────── */}
      <section style={sectionStyle}>
        <h2>Sin etiqueta visible</h2>
        <p style={descriptionStyle}>
          Sin <code>Output</code> ni etiqueta visible, el nombre accesible lo aporta{' '}
          <code>aria-label</code>.
        </p>
        <div style={stackStyle}>
          <ProgressBar
            value={40}
            size="md"
            color="primary"
            aria-label="Descarga en progreso"
            testId="progress-bar-aria-label"
          >
            <ProgressBar.Track>
              <ProgressBar.Fill />
            </ProgressBar.Track>
          </ProgressBar>
        </div>
      </section>

      <Divider />

      {/* ── 3. Sizes ─────────────────────────────────────────────────────── */}
      <section style={sectionStyle}>
        <h2>Tamaños</h2>
        <p style={descriptionStyle}>
          Variantes <code>size</code>: <code>sm</code>, <code>md</code>, <code>lg</code>.
        </p>
        <div style={stackStyle}>
          {SIZES.map((size) => (
            <div key={size}>
              <p style={labelStyle}>{size}</p>
              <ProgressBar
                value={50}
                size={size}
                aria-label={`Progreso tamaño ${size}`}
                testId={`progress-bar-size-${size}`}
              >
                <ProgressBar.Track>
                  <ProgressBar.Fill />
                </ProgressBar.Track>
              </ProgressBar>
            </div>
          ))}
        </div>
      </section>

      <Divider />

      {/* ── 4. Colors ────────────────────────────────────────────────────── */}
      <section style={sectionStyle}>
        <h2>Colores</h2>
        <p style={descriptionStyle}>
          Variantes <code>color</code>: <code>default</code>, <code>primary</code>,{' '}
          <code>secondary</code>, <code>warning</code>, <code>danger</code>,{' '}
          <code>success</code>.
        </p>
        <div style={stackStyle}>
          {COLORS.map((color) => (
            <div key={color}>
              <p style={labelStyle}>{color}</p>
              <ProgressBar
                value={50}
                size="md"
                color={color}
                aria-label={`Progreso color ${color}`}
                testId={`progress-bar-color-${color}`}
              >
                <ProgressBar.Track>
                  <ProgressBar.Fill />
                </ProgressBar.Track>
              </ProgressBar>
            </div>
          ))}
        </div>
      </section>

      <Divider />

      {/* ── 5. Interactive value ─────────────────────────────────────────── */}
      <section style={sectionStyle}>
        <h2>Valor interactivo</h2>
        <p style={descriptionStyle}>
          El consumidor controla el estado; el relleno se desplaza con una transición CSS,
          sin JavaScript de animación.
        </p>
        <InteractiveProgressBar />
      </section>

    </div>
  );
}
