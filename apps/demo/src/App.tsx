import { Button } from '@tatians-react-ui-lib/ui';

function App() {
  return (
    <div style={{ padding: '2rem', fontFamily: 'system-ui' }}>
      <h1>Demo App — Tatians-react-ui-lib Library</h1>
      <p>Aplicación que consume la librería @tatians-react-ui-lib.</p>
      
      <section style={{ marginTop: '2rem' }}>
        <h2>Componente ejemplo consumido</h2>
        <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
          <Button variant="primary">Primary Button</Button>
          <Button variant="secondary">Secondary Button</Button>
        </div>
      </section>
    </div>
  );
}

export default App;
