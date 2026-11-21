import { NumberInputDemo } from '../components/NumberInputDemo';

export function NumberInputPage() {
  return (
    <div style={{ padding: '2rem', maxWidth: '900px' }}>
      <h1 style={{ marginBottom: '0.5rem' }}>NumberInput</h1>
      <p style={{ color: 'var(--ui-fg-muted)', marginBottom: '2rem' }}>
        Campo numérico con stepper que sigue el patrón ARIA <code>spinbutton</code>. Aplica{' '}
        <code>step</code> con botones, teclado y rueda del mouse, ajusta el valor a{' '}
        <code>min</code>/<code>max</code>, admite decimales con <code>formatOptions</code> y
        funciona en modo controlado o no controlado.
      </p>
      <NumberInputDemo />
    </div>
  );
}
