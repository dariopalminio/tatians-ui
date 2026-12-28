import { ToastDemo } from '../components/ToastDemo';

export function ToastPage() {
  return (
    <div style={{ padding: '2rem', maxWidth: '800px' }}>
      <h1 style={{ marginBottom: '0.5rem' }}>Toast</h1>
      <p style={{ color: 'var(--ui-fg-muted)', marginBottom: '2rem' }}>
        Mensaje temporal que informa del resultado de una acción sin interrumpir. El consumidor
        controla la visibilidad con <code>isVisible</code> y <code>onClose</code>, y decide dónde
        se muestra: el componente no fija su posición en pantalla.
      </p>
      <ToastDemo />
    </div>
  );
}
