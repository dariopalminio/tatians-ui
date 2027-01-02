import { TabsDemo } from '../components/TabsDemo';

export function TabsPage() {
  return (
    <div style={{ padding: '2rem', maxWidth: '800px' }}>
      <h1 style={{ marginBottom: '0.5rem' }}>Tabs</h1>
      <p style={{ color: 'var(--ui-fg-muted)', marginBottom: '2rem' }}>
        Pestañas que reparten un contenido en secciones y muestran una a la vez, sin salir de la
        página ni perder lo que el usuario tenía a medias.
      </p>
      <TabsDemo />
    </div>
  );
}
