import { useState, type ReactNode } from 'react';
import {
  Button,
  Divider,
  Dropdown,
  EditIcon,
  Input,
  Label,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  TrashIcon,
  useDisclosure,
  type DropdownPlacement,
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

/** Wide enough for the examples not to cover each other when they open. */
const rowStyle: React.CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'flex-start',
  gap: '2rem 3rem',
};

const exampleStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: '0.5rem',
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

// ─── Action log ─────────────────────────────────────────────────────────────

/** Keeps the actions that an example has run, in order. */
function useActionLog() {
  const [actions, setActions] = useState<string[]>([]);
  const run = (action: string) => () => setActions((previous) => [...previous, action]);
  return { actions, run };
}

/** Shows every action that has run, so the E2E suite can assert them. */
function ActionLog({ actions, testId }: { actions: string[]; testId: string }) {
  return (
    <p style={descriptionStyle}>
      Ejecutadas:{' '}
      <span data-testid={`${testId}-actions`}>{actions.join(', ') || 'ninguna'}</span>
    </p>
  );
}

// ─── Examples ───────────────────────────────────────────────────────────────

interface ExampleItem {
  label: string;
  isDisabled?: boolean;
}

interface ListDropdownProps {
  testId: string;
  trigger: string;
  items: ExampleItem[];
  placement?: DropdownPlacement;
  isTriggerDisabled?: boolean;
  /** Stretches its children to the full width, as a flex column does by default. */
  isStretching?: boolean;
}

/** A Dropdown with plain items, followed by its action log. */
function ListDropdown({
  testId,
  trigger,
  items,
  placement,
  isTriggerDisabled,
  isStretching,
}: ListDropdownProps) {
  const { actions, run } = useActionLog();

  return (
    <div style={{ ...exampleStyle, alignItems: isStretching ? 'stretch' : 'flex-start' }}>
      <Dropdown testId={testId} placement={placement}>
        <Dropdown.Trigger>
          <Button size="sm" isDisabled={isTriggerDisabled}>
            {trigger}
          </Button>
        </Dropdown.Trigger>
        <Dropdown.Menu>
          {items.map(({ label, isDisabled }) => (
            <Dropdown.Item key={label} isDisabled={isDisabled} onAction={run(label)}>
              {label}
            </Dropdown.Item>
          ))}
        </Dropdown.Menu>
      </Dropdown>
      <ActionLog actions={actions} testId={testId} />
    </div>
  );
}

/** The note is the next stop of the Tab key, and the text is just below the trigger. */
function BasicExample() {
  const { actions, run } = useActionLog();

  return (
    <div style={exampleStyle}>
      <div style={{ ...rowStyle, alignItems: 'center' }}>
        <Dropdown testId="dropdown-basic">
          <Dropdown.Trigger>
            <Button size="sm">Acciones</Button>
          </Dropdown.Trigger>
          <Dropdown.Menu>
            <Dropdown.Item onAction={run('Editar')}>Editar</Dropdown.Item>
            <Dropdown.Item isDisabled onAction={run('Duplicar')}>
              Duplicar
            </Dropdown.Item>
            <Dropdown.Item color="danger" onAction={run('Eliminar')}>
              Eliminar
            </Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown>
        <div style={{ display: 'flex', alignItems: 'flex-start' }}>
          <Label htmlFor="dropdown-note" placement="outside-left">
            Nota
          </Label>
          <Input id="dropdown-note" testId="dropdown-note" />
        </div>
      </div>
      <p style={descriptionStyle} data-testid="dropdown-basic-text">
        El panel se superpone a este texto sin moverlo.
      </p>
      <ActionLog actions={actions} testId="dropdown-basic" />
    </div>
  );
}

/** One item of each kind. The icon has a name to show that the item does not get it. */
function IconsExample() {
  const { actions, run } = useActionLog();

  return (
    <div style={exampleStyle}>
      <Dropdown testId="dropdown-icons">
        <Dropdown.Trigger>
          <Button size="sm">Con íconos</Button>
        </Dropdown.Trigger>
        <Dropdown.Menu>
          <Dropdown.Item
            startIcon={<EditIcon size={16} aria-label="Lápiz" testId="dropdown-icons-edit-icon" />}
            onAction={run('Editar')}
          >
            Editar
          </Dropdown.Item>
          <Dropdown.Item onAction={run('Duplicar')}>Duplicar</Dropdown.Item>
          <Dropdown.Item isDisabled onAction={run('Archivar')}>
            Archivar
          </Dropdown.Item>
          <Dropdown.Item
            color="danger"
            startIcon={<TrashIcon size={16} testId="dropdown-icons-delete-icon" />}
            onAction={run('Eliminar')}
          >
            Eliminar
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown>
      <ActionLog actions={actions} testId="dropdown-icons" />
    </div>
  );
}

/** The action opens a dialog, which keeps the focus. */
function ConfirmExample() {
  const { actions, run } = useActionLog();
  const { isOpen, onOpen, onOpenChange } = useDisclosure();

  return (
    <div style={exampleStyle}>
      <Dropdown testId="dropdown-confirm">
        <Dropdown.Trigger>
          <Button size="sm">Con confirmación</Button>
        </Dropdown.Trigger>
        <Dropdown.Menu>
          <Dropdown.Item onAction={run('Editar')}>Editar</Dropdown.Item>
          <Dropdown.Item color="danger" onAction={onOpen}>
            Eliminar
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown>
      <ActionLog actions={actions} testId="dropdown-confirm" />

      <Modal isOpen={isOpen} onOpenChange={onOpenChange} testId="dropdown-confirm-dialog">
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader>Eliminar el informe</ModalHeader>
              <ModalBody>Esta acción no se puede deshacer.</ModalBody>
              <ModalFooter>
                <Button color="default" onClick={onClose}>
                  Cancelar
                </Button>
                <Button
                  color="danger"
                  onClick={() => {
                    run('Eliminar')();
                    onClose();
                  }}
                >
                  Eliminar
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </div>
  );
}

function InDialogExample() {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();

  return (
    <div style={exampleStyle}>
      <Button size="sm" color="secondary" onClick={onOpen} testId="dropdown-in-dialog-open">
        Abrir diálogo
      </Button>

      <Modal isOpen={isOpen} onOpenChange={onOpenChange} testId="dropdown-in-dialog-dialog">
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader>Informe mensual</ModalHeader>
              <ModalBody>
                <ListDropdown
                  testId="dropdown-in-dialog"
                  trigger="Acciones del informe"
                  items={[{ label: 'Editar' }, { label: 'Duplicar' }]}
                />
              </ModalBody>
              <ModalFooter>
                <Button color="default" onClick={onClose}>
                  Cerrar
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </div>
  );
}

// ─── Examples data ──────────────────────────────────────────────────────────

/** Two per row, with the ones that open upwards first: no panel covers another trigger. */
const PLACEMENTS: DropdownPlacement[] = ['top-start', 'top-end', 'bottom-start', 'bottom-end'];

const placementsStyle: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(2, 12rem)',
  gap: '2rem 4rem',
  padding: '4rem 0 5rem 4rem',
};

/** The long label makes the panel wider than its trigger, so the alignment can be seen. */
const PLACEMENT_ITEMS: ExampleItem[] = [{ label: 'Editar' }, { label: 'Mover a otra carpeta' }];

// ─── Main demo ──────────────────────────────────────────────────────────────

export function DropdownDemo() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
      <DemoSection
        title="Uso básico"
        description={
          <>
            El trigger abre y cierra el menú. También lo cierran elegir un ítem, Escape, Tab y un
            clic fuera. <code>color="danger"</code> distingue las acciones destructivas.
          </>
        }
      >
        <BasicExample />
      </DemoSection>

      <Divider />

      <DemoSection
        title="Ítems deshabilitados"
        description={
          <>
            <code>isDisabled</code> atenúa el ítem, y el teclado lo salta. Un trigger deshabilitado
            no abre el menú.
          </>
        }
      >
        <div style={rowStyle}>
          <ListDropdown
            testId="dropdown-more"
            trigger="Más acciones"
            items={[
              { label: 'Editar' },
              { label: 'Duplicar', isDisabled: true },
              { label: 'Descargar' },
            ]}
          />
          <ListDropdown
            testId="dropdown-edges"
            trigger="Primero y último"
            items={[
              { label: 'Editar', isDisabled: true },
              { label: 'Duplicar' },
              { label: 'Mover' },
              { label: 'Eliminar', isDisabled: true },
            ]}
          />
          <ListDropdown
            testId="dropdown-unavailable"
            trigger="Todos"
            items={[
              { label: 'Editar', isDisabled: true },
              { label: 'Eliminar', isDisabled: true },
            ]}
          />
          <ListDropdown
            testId="dropdown-disabled"
            trigger="Trigger deshabilitado"
            items={[{ label: 'Editar' }]}
            isTriggerDisabled
          />
        </div>
      </DemoSection>

      <Divider />

      <DemoSection
        title="Búsqueda por texto"
        description="Con el menú abierto, teclea una letra para ir al siguiente ítem que empieza por ella, o varias seguidas para afinar la búsqueda."
      >
        <ListDropdown
          testId="dropdown-typeahead"
          trigger="Buscar una acción"
          items={[
            { label: 'Editar' },
            { label: 'Duplicar' },
            { label: 'Eliminar' },
            { label: 'Exportar' },
          ]}
        />
      </DemoSection>

      <Divider />

      <DemoSection
        title="Íconos"
        description={
          <>
            <code>startIcon</code> se muestra delante de la etiqueta. Es decorativo: los lectores de
            pantalla solo reciben la etiqueta.
          </>
        }
      >
        <IconsExample />
      </DemoSection>

      <Divider />

      <DemoSection
        title="Diálogos"
        description="Una acción puede abrir un diálogo, que se queda con el foco y lo devuelve al trigger al cerrarse. Dentro de un diálogo, Escape cierra primero el menú."
      >
        <div style={rowStyle}>
          <ConfirmExample />
          <InDialogExample />
        </div>
      </DemoSection>

      <Divider />

      <DemoSection
        title="Posiciones"
        description={
          <>
            <code>placement</code> elige el lado del trigger y el borde que comparten. El panel no
            cambia de lado si le falta espacio.
          </>
        }
      >
        <div style={placementsStyle}>
          {/* Stretching, so the E2E suite checks that the panel follows its trigger, not its container */}
          {PLACEMENTS.map((placement) => (
            <ListDropdown
              key={placement}
              testId={`dropdown-placement-${placement}`}
              trigger={placement}
              placement={placement}
              items={PLACEMENT_ITEMS}
              isStretching
            />
          ))}
        </div>
      </DemoSection>
    </div>
  );
}
