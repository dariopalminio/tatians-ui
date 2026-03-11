import { SkeletonDemo } from '../components/SkeletonDemo';

export function SkeletonPage() {
  return (
    <div style={{ padding: '2rem', maxWidth: '900px' }}>
      <h1 style={{ marginBottom: '0.5rem' }}>Skeleton</h1>
      <p style={{ color: 'var(--ui-fg-muted)', marginBottom: '2rem' }}>
        Placeholder animado que representa el estado de carga de un componente.
        Controlado por la prop <code>isLoaded</code>; expone <code>data-loaded</code>
        para testing y transiciones deterministas entre el slot base (shimmer) y el
        slot content (contenido real).
      </p>
      <SkeletonDemo />
    </div>
  );
}
