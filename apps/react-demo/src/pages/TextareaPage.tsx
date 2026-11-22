import { TextareaDemo } from '../components/TextareaDemo';

export function TextareaPage() {
  return (
    <div style={{ padding: '2rem', maxWidth: '900px' }}>
      <h1 style={{ marginBottom: '0.5rem' }}>Textarea</h1>
      <p style={{ color: 'var(--ui-fg-muted)', marginBottom: '2rem' }}>
        Campo de texto multilínea accesible con etiqueta, texto de ayuda y mensaje de error.
        Admite los estados requerido, deshabilitado, solo lectura e inválido, funciona en modo
        controlado o no controlado y ajusta su alto al contenido entre <code>minRows</code> y{' '}
        <code>maxRows</code>.
      </p>
      <TextareaDemo />
    </div>
  );
}
