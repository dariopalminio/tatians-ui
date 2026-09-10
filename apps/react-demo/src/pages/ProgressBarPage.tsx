import { ProgressBarDemo } from '../components/ProgressBarDemo';

export function ProgressBarPage() {
  return (
    <div style={{ padding: '2rem', maxWidth: '900px' }}>
      <h1 style={{ marginBottom: '0.5rem' }}>ProgressBar</h1>
      <p style={{ color: 'var(--ui-fg-muted)', marginBottom: '2rem' }}>
        Indicador de progreso determinado con anatomía compuesta (<code>Track</code>,{' '}
        <code>Fill</code>, <code>Output</code>). Expone variantes de <code>size</code> y{' '}
        <code>color</code>, y comunica su avance mediante <code>role="progressbar"</code> con{' '}
        <code>aria-valuenow</code>, <code>aria-valuemin</code> y <code>aria-valuemax</code>.
      </p>
      <ProgressBarDemo />
    </div>
  );
}
