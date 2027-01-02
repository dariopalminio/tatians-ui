import { DropdownDemo } from '../components/DropdownDemo';

export function DropdownPage() {
  return (
    <div style={{ padding: '2rem', maxWidth: '800px' }}>
      <h1 style={{ marginBottom: '0.5rem' }}>Dropdown</h1>
      <p style={{ color: 'var(--ui-fg-muted)', marginBottom: '2rem' }}>
        Menú de acciones que un botón abre y cierra. Reúne las acciones de una navbar, una tabla o
        un listado sin llenar la interfaz de botones.
      </p>
      <DropdownDemo />
    </div>
  );
}
