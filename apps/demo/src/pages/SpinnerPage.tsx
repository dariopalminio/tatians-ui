import { SpinnerDemo } from '../components/SpinnerDemo';

export function SpinnerPage() {
  return (
    <div style={{ padding: '2rem', maxWidth: '900px' }}>
      <h1 style={{ marginBottom: '0.5rem' }}>Spinner</h1>
      <p style={{ color: 'var(--ui-fg-muted)', marginBottom: '2rem' }}>
        Indicador de carga circular, puramente visual. Expone variantes de{' '}
        <code>size</code> y <code>color</code>, y anuncia su estado mediante{' '}
        <code>role="status"</code> y <code>aria-label</code>.
      </p>
      <SpinnerDemo />
    </div>
  );
}
