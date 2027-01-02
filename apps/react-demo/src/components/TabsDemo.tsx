import { useState, type ReactNode } from 'react';
import {
  Button,
  Divider,
  Input,
  Label,
  Tab,
  TabList,
  TabPanel,
  Tabs,
  type TabsColor,
  type TabsProps,
  type TabsSize,
  type TabsVariant,
} from '@tatians-react-ui-lib/ui';

// ─── Shared style helpers ───────────────────────────────────────────────────

const sectionStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
};

const descriptionStyle: React.CSSProperties = {
  color: 'var(--ui-fg-muted)',
  fontSize: '0.875rem',
  margin: 0,
};

const examplesStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '2rem',
};

const exampleStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '0.75rem',
  // Lets the tabs wrap inside a grid cell instead of widening it
  minWidth: 0,
};

/** As many columns as fit, and never wider than the screen. */
const galleryStyle: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 18rem), 1fr))',
  gap: '1.5rem 2rem',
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
      <div style={examplesStyle}>{children}</div>
    </section>
  );
}

function Example({ caption, children }: { caption: ReactNode; children: ReactNode }) {
  return (
    <div style={exampleStyle}>
      <p style={descriptionStyle}>{caption}</p>
      {children}
    </div>
  );
}

// ─── Tabs of the examples ───────────────────────────────────────────────────

const LABELS = {
  summary: 'Resumen',
  details: 'Detalles',
  reviews: 'Reseñas',
  shipping: 'Envíos',
};

type TabKey = keyof typeof LABELS;

const THREE_TABS: TabKey[] = ['summary', 'details', 'reviews'];
const FOUR_TABS: TabKey[] = [...THREE_TABS, 'shipping'];

interface ProductTabsProps extends Omit<TabsProps, 'children'> {
  testId: string;
  /** Accessible name of the tab list. */
  name?: string;
  tabs?: TabKey[];
  disabledTabs?: TabKey[];
  /** Content of the "Detalles" panel, instead of a text. */
  details?: ReactNode;
}

/** The same sections in every example, with the same keys. */
function ProductTabs({
  name = 'Información del producto',
  tabs = THREE_TABS,
  disabledTabs = [],
  details,
  ...props
}: ProductTabsProps) {
  return (
    <Tabs {...props}>
      <TabList aria-label={name}>
        {tabs.map((key) => (
          <Tab key={key} tabKey={key} isDisabled={disabledTabs.includes(key)}>
            {LABELS[key]}
          </Tab>
        ))}
      </TabList>
      {tabs.map((key) => (
        <TabPanel key={key} tabKey={key}>
          {(key === 'details' && details) || `Contenido de la sección ${LABELS[key]}.`}
        </TabPanel>
      ))}
    </Tabs>
  );
}

/** Button before or after an example, to reach it or leave it with the Tab key. */
function NeighbourButton({ testId, children }: { testId: string; children: ReactNode }) {
  return (
    <div>
      <Button size="sm" color="default" testId={testId}>
        {children}
      </Button>
    </div>
  );
}

// ─── Change log ─────────────────────────────────────────────────────────────

/** Keeps the keys that an example has notified, in order. */
function useChangeLog() {
  const [changes, setChanges] = useState<string[]>([]);
  const notify = (key: string) => setChanges((previous) => [...previous, key]);
  return { changes, notify };
}

/** Shows every key notified, so the E2E suite can assert them. */
function ChangeLog({ changes, testId }: { changes: string[]; testId: string }) {
  return (
    <p style={descriptionStyle}>
      Claves notificadas:{' '}
      <span data-testid={`${testId}-changes`}>{changes.join(', ') || 'ninguna'}</span>
    </p>
  );
}

// ─── Examples ───────────────────────────────────────────────────────────────

function BasicExample() {
  const { changes, notify } = useChangeLog();

  return (
    <div style={exampleStyle}>
      <NeighbourButton testId="tabs-basic-before">Botón anterior</NeighbourButton>
      <ProductTabs
        testId="tabs-basic"
        onSelectionChange={notify}
        details={
          <>
            <Label htmlFor="tabs-basic-note">Nota</Label>
            <Input id="tabs-basic-note" testId="tabs-basic-note" />
          </>
        }
      />
      <ChangeLog changes={changes} testId="tabs-basic" />
    </div>
  );
}

function ControlledExample() {
  const [selectedKey, setSelectedKey] = useState('summary');

  return (
    <Example
      caption={
        <>
          <code>selectedKey</code> cambia con las pestañas y con un botón externo.
        </>
      }
    >
      <div>
        <Button size="sm" onClick={() => setSelectedKey('reviews')} testId="tabs-controlled-go">
          Ir a Reseñas
        </Button>
      </div>
      <ProductTabs
        testId="tabs-controlled"
        selectedKey={selectedKey}
        onSelectionChange={setSelectedKey}
      />
    </Example>
  );
}

function FixedExample() {
  const { changes, notify } = useChangeLog();

  return (
    <Example
      caption={
        <>
          <code>selectedKey</code> fija: la elección se notifica, pero no cambia la selección.
        </>
      }
    >
      <ProductTabs testId="tabs-fixed" selectedKey="summary" onSelectionChange={notify} />
      <ChangeLog changes={changes} testId="tabs-fixed" />
    </Example>
  );
}

function DisabledExample() {
  const { changes, notify } = useChangeLog();

  return (
    <Example caption="Una pestaña deshabilitada no se puede elegir.">
      <ProductTabs testId="tabs-disabled" disabledTabs={['reviews']} onSelectionChange={notify} />
      <ChangeLog changes={changes} testId="tabs-disabled" />
    </Example>
  );
}

// ─── Gallery ────────────────────────────────────────────────────────────────

const COLORS: TabsColor[] = ['default', 'primary', 'secondary', 'success', 'warning', 'danger'];
const VARIANTS: TabsVariant[] = ['underlined', 'solid', 'bordered', 'light'];
const SIZES: TabsSize[] = ['sm', 'md', 'lg'];

/** Every combination of color and variant, and a vertical example, with a tab of each state. */
function Gallery() {
  return (
    <div style={galleryStyle} data-testid="tabs-gallery">
      {COLORS.flatMap((color) =>
        VARIANTS.map((variant) => (
          <Example key={`${color}-${variant}`} caption={<code>{`${color} · ${variant}`}</code>}>
            <ProductTabs
              testId={`tabs-gallery-${color}-${variant}`}
              name={`${color} ${variant}`}
              color={color}
              variant={variant}
              disabledTabs={['reviews']}
            />
          </Example>
        ))
      )}
      <Example caption={<code>vertical</code>}>
        <ProductTabs
          testId="tabs-gallery-vertical"
          name="vertical"
          orientation="vertical"
          disabledTabs={['reviews']}
        />
      </Example>
    </div>
  );
}

// ─── Main demo ──────────────────────────────────────────────────────────────

export function TabsDemo() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
      <DemoSection
        title="Uso básico"
        description="Un clic o las flechas cambian de sección. Inicio y Fin van a la primera y a la última, y Tab pasa de la lista al panel. El texto de la nota se conserva al cambiar de pestaña."
      >
        <BasicExample />
      </DemoSection>

      <Divider />

      <DemoSection
        title="Selección inicial"
        description={
          <>
            <code>defaultSelectedKey</code> elige la pestaña con la que empieza. Sin ella, empieza en
            la primera disponible.
          </>
        }
      >
        <div style={exampleStyle}>
          <NeighbourButton testId="tabs-default-before">Botón anterior</NeighbourButton>
          <ProductTabs testId="tabs-default" defaultSelectedKey="details" />
          <NeighbourButton testId="tabs-default-after">Botón posterior</NeighbourButton>
        </div>
      </DemoSection>

      <Divider />

      <DemoSection
        title="Selección controlada"
        description={
          <>
            Con <code>selectedKey</code>, la selección la decide la aplicación.{' '}
            <code>onSelectionChange</code> avisa de lo que elige el usuario.
          </>
        }
      >
        <ControlledExample />
        <FixedExample />
        <Example caption="Con una clave que no tiene ninguna pestaña, no hay selección ni panel.">
          <NeighbourButton testId="tabs-unknown-before">Botón anterior</NeighbourButton>
          <ProductTabs testId="tabs-unknown" selectedKey="pricing" />
        </Example>
      </DemoSection>

      <Divider />

      <DemoSection
        title="Pestañas deshabilitadas"
        description={
          <>
            <code>isDisabled</code> atenúa la pestaña, y el teclado la salta.
          </>
        }
      >
        <DisabledExample />
        <Example caption="La pestaña deshabilitada está entre dos disponibles.">
          <ProductTabs testId="tabs-skip" disabledTabs={['details']} />
        </Example>
        <Example caption="La primera y la última están deshabilitadas.">
          <ProductTabs
            testId="tabs-edges"
            tabs={FOUR_TABS}
            disabledTabs={['summary', 'shipping']}
          />
        </Example>
        <Example caption="La aplicación puede seleccionar una pestaña deshabilitada.">
          <NeighbourButton testId="tabs-locked-before">Botón anterior</NeighbourButton>
          <ProductTabs
            testId="tabs-locked"
            defaultSelectedKey="summary"
            disabledTabs={['summary']}
          />
        </Example>
      </DemoSection>

      <Divider />

      <DemoSection
        title="Orientación vertical"
        description={
          <>
            Con <code>orientation="vertical"</code>, el panel queda al lado de la lista y se usan las
            flechas Arriba y Abajo.
          </>
        }
      >
        <ProductTabs testId="tabs-vertical" orientation="vertical" />
      </DemoSection>

      <Divider />

      <DemoSection
        title="Tamaños"
        description={
          <>
            <code>size</code> usa las mismas alturas que los botones.
          </>
        }
      >
        {SIZES.map((size) => (
          <Example key={size} caption={<code>{size}</code>}>
            <ProductTabs testId={`tabs-size-${size}`} size={size} />
          </Example>
        ))}
      </DemoSection>

      <Divider />

      <DemoSection
        title="Colores y variantes"
        description={
          <>
            <code>variant</code> cambia la lista, y <code>color</code>, la pestaña seleccionada.
          </>
        }
      >
        <Gallery />
      </DemoSection>
    </div>
  );
}
