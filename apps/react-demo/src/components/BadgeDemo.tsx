import { useState, type ReactNode } from 'react';
import {
  AlertIcon,
  Badge,
  Button,
  Divider,
  type BadgeColor,
  type BadgePlacement,
  type BadgeProps,
  type BadgeVariant,
} from '@tatians-react-ui-lib/ui';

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

/** The indicator sticks out of its child, so the examples leave room around it. */
const rowStyle: React.CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'flex-end',
  gap: '1.5rem 3rem',
  paddingTop: '0.5rem',
};

const exampleStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '0.75rem',
};

const avatarStyle: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '40px',
  height: '40px',
  borderRadius: 'var(--ui-radius-md)',
  backgroundColor: 'var(--ui-border-default)',
  color: 'var(--ui-fg-default)',
  fontSize: '0.875rem',
};

const cellStyle: React.CSSProperties = {
  padding: '0.75rem 2rem 0.5rem 0',
  textAlign: 'left',
  fontWeight: 'normal',
  fontSize: '0.875rem',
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

function Example({ caption, children }: { caption: string; children: ReactNode }) {
  return (
    <div style={exampleStyle}>
      {children}
      <code style={descriptionStyle}>{caption}</code>
    </div>
  );
}

/** Badge over a notifications icon. The icon gets the testId `{testId}-child`. */
function BellBadge({ testId, ...props }: BadgeProps & { testId: string }) {
  return (
    <Badge {...props} testId={testId}>
      <AlertIcon size={32} aria-label="Notificaciones" testId={`${testId}-child`} />
    </Badge>
  );
}

// ─── Examples data ──────────────────────────────────────────────────────────

const CORNERS: { placement: BadgePlacement; color: BadgeColor }[] = [
  { placement: 'top-left', color: 'warning' },
  { placement: 'top-right', color: 'primary' },
  { placement: 'bottom-left', color: 'danger' },
  { placement: 'bottom-right', color: 'success' },
];

const COLORS: BadgeColor[] = ['default', 'primary', 'secondary', 'success', 'warning', 'danger'];
const VARIANTS: BadgeVariant[] = ['solid', 'flat', 'faded'];

// ─── Gallery ────────────────────────────────────────────────────────────────

/**
 * Every combination of color and variant, and a dot that conveys a status.
 * The counters have two digits because axe does not fail a low contrast on a
 * single character.
 */
function Gallery() {
  return (
    <div style={sectionStyle} data-testid="badge-gallery">
      <table style={{ borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th scope="col" style={cellStyle}>
              color
            </th>
            {VARIANTS.map((variant) => (
              <th key={variant} scope="col" style={cellStyle}>
                {variant}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {COLORS.map((color) => (
            <tr key={color}>
              <th scope="row" style={cellStyle}>
                {color}
              </th>
              {VARIANTS.map((variant) => (
                <td key={variant} style={cellStyle}>
                  <BellBadge
                    content={12}
                    color={color}
                    variant={variant}
                    testId={`badge-gallery-${color}-${variant}`}
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <Badge isDot color="success" placement="bottom-right" ariaLabel="En línea" testId="badge-status">
        <span style={avatarStyle} data-testid="badge-status-child">
          AR
        </span>
      </Badge>
    </div>
  );
}

// ─── Interactive examples ───────────────────────────────────────────────────

/** The button hides the indicator of its own Badge, and keeps the focus. */
function Inbox() {
  const [isRead, setIsRead] = useState(false);

  return (
    <div style={rowStyle}>
      <Badge
        content={5}
        color="danger"
        ariaLabel="5 notificaciones"
        isInvisible={isRead}
        testId="badge-inbox"
      >
        <Button color="default" onClick={() => setIsRead(true)} testId="badge-inbox-child">
          Marcar como leído
        </Button>
      </Badge>
      {isRead && (
        <Button size="sm" onClick={() => setIsRead(false)} testId="badge-inbox-restore">
          Volver a mostrar
        </Button>
      )}
    </div>
  );
}

/** Counts its activations, so the E2E suite can assert them. */
function ButtonUnderBadge() {
  const [activations, setActivations] = useState(0);

  return (
    <div style={rowStyle}>
      <Badge content={5} color="danger" testId="badge-button">
        <Button
          color="default"
          onClick={() => setActivations((previous) => previous + 1)}
          testId="badge-button-child"
        >
          Veces activado: <span data-testid="badge-button-activations">{activations}</span>
        </Button>
      </Badge>
      <Button color="default" testId="badge-button-next">
        Siguiente botón
      </Button>
    </div>
  );
}

// ─── Main demo ──────────────────────────────────────────────────────────────

export function BadgeDemo() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
      <DemoSection
        title="Contador"
        description={
          <>
            <code>content</code> admite un número, incluido el cero, o un texto corto. Sin él no hay
            indicador. Sin hijo, el indicador se muestra solo.
          </>
        }
      >
        <div style={rowStyle}>
          <Example caption='content="5"'>
            <BellBadge content="5" color="danger" testId="badge-icon" />
          </Example>
          <Example caption='content="Nuevo"'>
            <BellBadge content="Nuevo" color="primary" testId="badge-text" />
          </Example>
          <Example caption="content={0}">
            <BellBadge content={0} testId="badge-zero" />
          </Example>
          <Example caption="sin content">
            <BellBadge testId="badge-empty" />
          </Example>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span data-testid="badge-standalone-text">Mensajes sin leer</span>
          <Badge content="8" color="primary" testId="badge-standalone" />
        </div>
      </DemoSection>

      <Divider />

      <DemoSection
        title="Posiciones"
        description={
          <>
            <code>placement</code> elige la esquina del hijo. El indicador crece hacia fuera, así
            que un texto largo no lo tapa.
          </>
        }
      >
        <div style={rowStyle}>
          {CORNERS.map(({ placement, color }) => (
            <Example key={placement} caption={placement}>
              <BellBadge
                content="3"
                color={color}
                placement={placement}
                testId={`badge-corner-${placement}`}
              />
            </Example>
          ))}
        </div>
      </DemoSection>

      <Divider />

      <DemoSection
        title="Tope de conteo"
        description={
          <>
            Por encima de <code>maxCount</code> (99 por defecto) se muestra el tope seguido de{' '}
            <code>+</code>.
          </>
        }
      >
        <div style={rowStyle}>
          <Example caption='content="120"'>
            <BellBadge content="120" maxCount={99} color="danger" testId="badge-max-count" />
          </Example>
        </div>
      </DemoSection>

      <Divider />

      <DemoSection
        title="Modo punto"
        description={
          <>
            <code>isDot</code> muestra un punto sin texto, siempre redondo. Sin{' '}
            <code>ariaLabel</code> es decorativo.
          </>
        }
      >
        <div style={rowStyle}>
          <Example caption="isDot">
            <BellBadge isDot color="danger" testId="badge-dot" />
          </Example>
          <Example caption='shape="rectangle"'>
            <BellBadge isDot shape="rectangle" color="primary" testId="badge-dot-rectangle" />
          </Example>
        </div>
      </DemoSection>

      <Divider />

      <DemoSection
        title="Colores y variantes"
        description={
          <>
            Seis valores de <code>color</code> y tres de <code>variant</code>. El punto del avatar
            comunica un estado con <code>ariaLabel</code>.
          </>
        }
      >
        <Gallery />
      </DemoSection>

      <Divider />

      <DemoSection
        title="Formas"
        description={
          <>
            <code>shape</code> es la forma del indicador, no la del hijo.
          </>
        }
      >
        <div style={rowStyle}>
          <Example caption="circle">
            <BellBadge content={12} color="primary" shape="circle" testId="badge-circle" />
          </Example>
          <Example caption="rectangle">
            <BellBadge content={12} color="primary" shape="rectangle" testId="badge-rectangle" />
          </Example>
        </div>
      </DemoSection>

      <Divider />

      <DemoSection
        title="Ocultar el indicador"
        description={
          <>
            <code>isInvisible</code> retira el indicador, también para los lectores de pantalla. El
            hijo sigue montado y conserva el foco.
          </>
        }
      >
        <Inbox />
      </DemoSection>

      <Divider />

      <DemoSection
        title="Uso con botones"
        description="El indicador no recibe el foco ni los clics: al pulsarlo se activa el botón que tiene debajo."
      >
        <ButtonUnderBadge />
        <p style={descriptionStyle}>
          Para que el conteo se lea al llegar al botón con Tab, pon el Badge <strong>dentro</strong>{' '}
          y el nombre en el ícono, no en el botón: un <code>aria-label</code> en el botón sustituye
          a todo su contenido. Este se llama «Notificaciones 5 sin leer».
        </p>
        <Button color="default" appearance="transparent" isIconOnly testId="badge-inside-button">
          <Badge content={5} color="danger" ariaLabel="5 sin leer" testId="badge-inside">
            <AlertIcon aria-label="Notificaciones" testId="badge-inside-child" />
          </Badge>
        </Button>
      </DemoSection>
    </div>
  );
}
