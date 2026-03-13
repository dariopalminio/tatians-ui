import { SelectDemo } from '../components/SelectDemo';

export function SelectPage() {
  return (
    <div style={{ padding: '2rem', maxWidth: '860px' }}>
      <h1 style={{ marginBottom: '0.5rem' }}>Select</h1>
      <p style={{ color: 'var(--ui-fg-muted)', marginBottom: '2rem', fontSize: '0.9375rem' }}>
        Select es un campo desplegable (Combo Box) con soporte de selección simple y múltiple, opciones estáticas y dinámicas,
        agrupación por secciones, y API controlada para <code>selectedKeys</code> e <code>isOpen</code>.
        Incluye navegación por teclado y semántica ARIA completa.
      </p>
      <SelectDemo />
    </div>
  );
}
