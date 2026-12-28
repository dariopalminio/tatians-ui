import { useState, type FormEvent, type ReactNode } from 'react';
import { Button, Divider, Input, Label, Toast, type ToastProps } from '@tatians-react-ui-lib/ui';

// ─── Shared style helpers ───────────────────────────────────────────────────

const sectionStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: '1rem',
};

const descriptionStyle: React.CSSProperties = {
  color: 'var(--ui-fg-muted)',
  fontSize: '0.875rem',
  margin: 0,
};

/** The Toast sets no position or width limit of its own: the consumer does. */
const stackStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '0.75rem',
  width: '100%',
  maxWidth: '420px',
};

interface DemoSectionProps {
  title: string;
  description: ReactNode;
  children: ReactNode;
}

function DemoSection({ title, description, children }: DemoSectionProps) {
  return (
    <section style={sectionStyle}>
      <h2>{title}</h2>
      <p style={descriptionStyle}>{description}</p>
      {children}
    </section>
  );
}

// ─── Persistent Toasts ──────────────────────────────────────────────────────

/** Without `testId`, so each one gets the default `ui-toast-{variant}`. */
const VARIANT_TOASTS: ToastProps[] = [
  {
    variant: 'success',
    title: 'Cambios guardados',
    description: 'Tu perfil está actualizado.',
  },
  {
    variant: 'error',
    title: 'No se pudo guardar',
    description: 'Revisa tu conexión e inténtalo de nuevo.',
  },
  {
    variant: 'warning',
    title: 'Tu sesión está por expirar',
    description: 'Guarda tu trabajo en los próximos 5 minutos.',
  },
  {
    variant: 'info',
    title: 'Hay una versión nueva',
    description: 'Recarga la página para usarla.',
  },
  {
    variant: 'default',
    title: 'Copiado al portapapeles',
    description: 'Pega el enlace donde lo necesites.',
  },
];

const CUSTOM_ICON_TOASTS: ToastProps[] = [
  {
    variant: 'error',
    icon: (
      <span aria-hidden="true" data-testid="toast-custom-icon-glyph">
        🔌
      </span>
    ),
    title: 'Sin conexión',
    description: 'Volveremos a intentarlo en cuanto haya red.',
    testId: 'toast-custom-icon',
  },
];

const STACKED_TOASTS: ToastProps[] = [
  { variant: 'info', title: 'Informe de enero listo', testId: 'toast-stack-1' },
  { variant: 'info', title: 'Informe de febrero listo', testId: 'toast-stack-2' },
  { variant: 'info', title: 'Informe de marzo listo', testId: 'toast-stack-3' },
];

interface PersistentToastsProps {
  toasts: ToastProps[];
  testId: string;
}

/** Toasts that stay until they are closed one by one. */
function PersistentToasts({ toasts, testId }: PersistentToastsProps) {
  const [closed, setClosed] = useState<number[]>([]);

  return (
    <>
      <div style={stackStyle} data-testid={testId}>
        {toasts.map((toast, index) => (
          <Toast
            key={index}
            {...toast}
            timeout={0}
            isVisible={!closed.includes(index)}
            onClose={() => setClosed((previous) => [...previous, index])}
          />
        ))}
      </div>
      {closed.length > 0 && (
        <Button size="sm" onClick={() => setClosed([])} testId={`${testId}-restore`}>
          Volver a mostrar
        </Button>
      )}
    </>
  );
}

// ─── Self-closing Toast ─────────────────────────────────────────────────────

/** Shows how many times `onClose` was called so the E2E suite can assert it. */
function SelfClosingToast() {
  const [isVisible, setIsVisible] = useState(false);
  const [closeRequests, setCloseRequests] = useState(0);

  return (
    <>
      <Button onClick={() => setIsVisible(true)} testId="toast-save">
        Guardar cambios
      </Button>
      <div style={stackStyle}>
        <Toast
          variant="success"
          title="Cambios guardados"
          description="Tu perfil está actualizado."
          timeout={3000}
          isVisible={isVisible}
          onClose={() => {
            setIsVisible(false);
            setCloseRequests((count) => count + 1);
          }}
          testId="toast-saved"
        />
      </div>
      <p style={descriptionStyle}>
        Llamadas a <code>onClose</code>:{' '}
        <strong data-testid="toast-saved-close-requests">{closeRequests}</strong>
      </p>
    </>
  );
}

// ─── Toast while typing ─────────────────────────────────────────────────────

function NoteWithToast() {
  const [note, setNote] = useState('');
  const [isVisible, setIsVisible] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsVisible(true);
  };

  return (
    <>
      <form onSubmit={handleSubmit} style={{ width: '100%', maxWidth: '420px' }}>
        <Label htmlFor="toast-note-field" testId="toast-note-label">
          Nota
        </Label>
        <Input
          id="toast-note-field"
          placeholder="Escribe y pulsa Enter"
          value={note}
          onChange={(event) => setNote(event.target.value)}
          testId="toast-note"
        />
      </form>
      <div style={stackStyle}>
        <Toast
          variant="info"
          title="Nota guardada"
          isVisible={isVisible}
          onClose={() => setIsVisible(false)}
          testId="toast-note-saved"
        />
      </div>
    </>
  );
}

// ─── Main demo ──────────────────────────────────────────────────────────────

export function ToastDemo() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
      <DemoSection
        title="Variantes"
        description={
          <>
            <code>variant</code> define el color, el ícono y la forma de anunciarse:{' '}
            <code>error</code> interrumpe al lector de pantalla y el resto espera. Con{' '}
            <code>timeout=0</code> permanecen hasta que se cierran.
          </>
        }
      >
        <PersistentToasts toasts={VARIANT_TOASTS} testId="toast-gallery" />
      </DemoSection>

      <Divider />

      <DemoSection
        title="Ícono propio"
        description={
          <>
            <code>icon</code> sustituye al ícono de la variante sin cambiar su color ni su anuncio.
          </>
        }
      >
        <PersistentToasts toasts={CUSTOM_ICON_TOASTS} testId="toast-icon-example" />
      </DemoSection>

      <Divider />

      <DemoSection
        title="Cierre automático"
        description={
          <>
            Con <code>timeout=3000</code> se cierra a los 3 segundos. La cuenta se pausa mientras
            el puntero está encima o el foco está dentro, y sigue con el tiempo restante.
          </>
        }
      >
        <SelfClosingToast />
      </DemoSection>

      <Divider />

      <DemoSection
        title="Varios Toasts"
        description="Cada Toast gestiona su propio cierre sin afectar a los demás."
      >
        <PersistentToasts toasts={STACKED_TOASTS} testId="toast-stack" />
      </DemoSection>

      <Divider />

      <DemoSection
        title="Sin interrumpir la escritura"
        description="El Toast aparece sin tomar el foco: puedes seguir escribiendo en el campo."
      >
        <NoteWithToast />
      </DemoSection>
    </div>
  );
}
