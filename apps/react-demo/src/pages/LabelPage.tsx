import { LabelDemo } from '../components/LabelDemo';

export function LabelPage() {
  return (
    <div style={{ padding: '2rem', maxWidth: '900px' }}>
      <h1 style={{ marginBottom: '0.5rem' }}>Label</h1>
      <p style={{ color: 'var(--ui-fg-muted)', marginBottom: '2rem' }}>
        Etiqueta accesible para controles de formulario. Comunica los estados{' '}
        <code>isRequired</code>, <code>isDisabled</code> e <code>isInvalid</code> del
        control asociado mediante clases BEM y tokens semánticos, sin depender únicamente
        del color.
      </p>
      <LabelDemo />
    </div>
  );
}
