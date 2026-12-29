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

// ─── Self-closing Toasts ────────────────────────────────────────────────────

const SAVED_TOASTS: TimedToast[] = [
  {
    title: 'Cambios guardados',
    description: 'Tu perfil está actualizado.',
    testId: 'toast-saved',
  },
];

const EXPORT_TOASTS: TimedToast[] = [
  { title: 'Informe de ventas exportado', testId: 'toast-export-1' },
  { title: 'Informe de gastos exportado', testId: 'toast-export-2' },
];

type TimedToast = ToastProps & { testId: string };

interface SelfClosingToastsProps {
  action: string;
  actionTestId: string;
  toasts: TimedToast[];
}

/**
 * Button that shows its Toasts for 3 seconds. Also shows how many times each one
 * has called `onClose`, so the E2E suite can assert it.
 */
function SelfClosingToasts({ action, actionTestId, toasts }: SelfClosingToastsProps) {
  const [visible, setVisible] = useState<string[]>([]);
  const [closeRequests, setCloseRequests] = useState<Record<string, number>>({});

  const handleClose = (testId: string) => {
    setVisible((previous) => previous.filter((id) => id !== testId));
    setCloseRequests((previous) => ({ ...previous, [testId]: (previous[testId] ?? 0) + 1 }));
  };

  return (
    <>
      <Button onClick={() => setVisible(toasts.map(({ testId }) => testId))} testId={actionTestId}>
        {action}
      </Button>
      <div style={stackStyle}>
        {toasts.map((toast) => (
          <Toast
            key={toast.testId}
            variant="success"
            timeout={3000}
            {...toast}
            isVisible={visible.includes(toast.testId)}
            onClose={() => handleClose(toast.testId)}
          />
        ))}
      </div>
      {toasts.map(({ title, testId }) => (
        <p key={testId} style={descriptionStyle}>
          Llamadas a <code>onClose</code> de «{title}»:{' '}
          <strong data-testid={`${testId}-close-requests`}>{closeRequests[testId] ?? 0}</strong>
        </p>
      ))}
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
        <SelfClosingToasts
          action="Guardar cambios"
          actionTestId="toast-save"
          toasts={SAVED_TOASTS}
        />
      </DemoSection>

      <Divider />

      <DemoSection
        title="Varios Toasts"
        description="Cada Toast gestiona su cuenta, su pausa y su cierre sin afectar a los demás."
      >
        <PersistentToasts toasts={STACKED_TOASTS} testId="toast-stack" />
        <SelfClosingToasts
          action="Exportar informes"
          actionTestId="toast-export"
          toasts={EXPORT_TOASTS}
        />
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
