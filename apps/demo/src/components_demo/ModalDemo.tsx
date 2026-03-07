import { useState } from "react";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  useDisclosure,
} from "@tatians-react-ui-lib/ui";

export function ModalDemo() {
  return (
    <div className="space-y-8 p-6">
      {/* AI-friendly micro guide */}
      <section data-testid="ai-friendly-demo">
        <h2>🤖 AI-friendly Modal</h2>
        <div style={{
          marginTop: '0.75rem',
          padding: '0.875rem 1rem',
          background: 'var(--ui-bg-muted)',
          border: '1px solid var(--ui-border-default)',
          borderRadius: '8px',
          fontSize: '0.875rem',
        }}>
          <p style={{ margin: 0, color: 'var(--ui-fg-muted)' }}>
            Copy a standalone <strong>Modal</strong> into your project. Uses focus-trap-react for accessible focus management.
          </p>
          <pre style={{
            margin: '0.625rem 0 0',
            padding: '0.5rem 0.75rem',
            background: 'var(--ui-bg-surface-raised)',
            border: '1px solid var(--ui-border-subtle)',
            borderRadius: '6px',
            fontSize: '0.875rem',
            overflowX: 'auto',
          }}>
            <code>npx tatians-ui@latest add modal</code>
          </pre>
          <p style={{ margin: '0.5rem 0 0', color: 'var(--ui-fg-muted)' }}>
            Copies to <code style={{ fontSize: '0.8125rem' }}>./components/ui/modal/</code>
            {' '}· install: <code style={{ fontSize: '0.8125rem' }}>npm install focus-trap-react</code>
          </p>
        </div>
      </section>

      {/* Basic */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold">Basic Modal</h2>
        <BasicModal />
      </section>

      {/* Sizes */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold">Sizes</h2>
        <div className="flex flex-wrap gap-2">
          {(["xs", "sm", "md", "lg", "xl", "2xl", "full"] as const).map((size) => (
            <SizeModal key={size} size={size} />
          ))}
        </div>
      </section>

      {/* Placements */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold">Placements</h2>
        <div className="flex flex-wrap gap-2">
          {(["auto", "top", "bottom", "center", "top-center", "bottom-center"] as const).map(
            (placement) => (
              <PlacementModal key={placement} placement={placement} />
            )
          )}
        </div>
      </section>

      {/* Backdrop */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold">Backdrop variants</h2>
        <div className="flex gap-2">
          {(["transparent", "opaque", "blur"] as const).map((backdrop) => (
            <BackdropModal key={backdrop} backdrop={backdrop} />
          ))}
        </div>
      </section>

      {/* Scroll behavior */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold">Scroll behavior</h2>
        <div className="flex gap-2">
          <ScrollModal scrollBehavior="inside" label="Scroll inside" />
          <ScrollModal scrollBehavior="outside" label="Scroll outside" />
        </div>
      </section>

      {/* Non-dismissable */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold">Non-dismissable</h2>
        <NonDismissableModal />
      </section>
    </div>
  );
}

function BasicModal() {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  return (
    <>
      <Button onClick={onOpen} testId="modal-demo-open-basic">
        Open modal
      </Button>
      <Modal
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        testId="modal-demo-basic"
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader>Welcome to Modal</ModalHeader>
              <ModalBody>
                <p>This is a basic modal dialog. Focus is trapped inside. Press Escape or click outside to close.</p>
              </ModalBody>
              <ModalFooter>
                <Button color="secondary" onClick={onClose} testId="modal-demo-cancel">
                  Cancel
                </Button>
                <Button onClick={onClose} testId="modal-demo-confirm">
                  Confirm
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  );
}

function SizeModal({ size }: { size: "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "full" }) {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  return (
    <>
      <Button size="sm" onClick={onOpen} testId={`modal-demo-open-size-${size}`}>
        {size}
      </Button>
      <Modal isOpen={isOpen} onOpenChange={onOpenChange} size={size} testId={`modal-demo-size-${size}`}>
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader>Size: {size}</ModalHeader>
              <ModalBody>Modal with size "{size}".</ModalBody>
              <ModalFooter>
                <Button onClick={onClose}>Close</Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  );
}

function PlacementModal({
  placement,
}: {
  placement: "auto" | "top" | "bottom" | "center" | "top-center" | "bottom-center";
}) {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  return (
    <>
      <Button size="sm" onClick={onOpen} testId={`modal-demo-open-placement-${placement}`}>
        {placement}
      </Button>
      <Modal
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        placement={placement}
        testId={`modal-demo-placement-${placement}`}
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader>Placement: {placement}</ModalHeader>
              <ModalBody>Modal placed at "{placement}".</ModalBody>
              <ModalFooter>
                <Button onClick={onClose}>Close</Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  );
}

function BackdropModal({ backdrop }: { backdrop: "transparent" | "opaque" | "blur" }) {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  return (
    <>
      <Button size="sm" onClick={onOpen} testId={`modal-demo-open-backdrop-${backdrop}`}>
        {backdrop}
      </Button>
      <Modal
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        backdrop={backdrop}
        testId={`modal-demo-backdrop-${backdrop}`}
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader>Backdrop: {backdrop}</ModalHeader>
              <ModalBody>Backdrop style is "{backdrop}".</ModalBody>
              <ModalFooter>
                <Button onClick={onClose}>Close</Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  );
}

function ScrollModal({
  scrollBehavior,
  label,
}: {
  scrollBehavior: "inside" | "outside";
  label: string;
}) {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  return (
    <>
      <Button size="sm" onClick={onOpen} testId={`modal-demo-open-scroll-${scrollBehavior}`}>
        {label}
      </Button>
      <Modal
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        scrollBehavior={scrollBehavior}
        size="md"
        testId={`modal-demo-scroll-${scrollBehavior}`}
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader>Scroll: {scrollBehavior}</ModalHeader>
              <ModalBody>
                {Array.from({ length: 15 }, (_, i) => (
                  <p key={i} style={{ margin: "8px 0" }}>
                    Content line {i + 1}
                  </p>
                ))}
              </ModalBody>
              <ModalFooter>
                <Button onClick={onClose}>Close</Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  );
}

function NonDismissableModal() {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  return (
    <>
      <Button onClick={onOpen} testId="modal-demo-open-non-dismissable">
        Open non-dismissable
      </Button>
      <Modal
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        isDismissable={false}
        isKeyboardDismissDisabled
        testId="modal-demo-non-dismissable"
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader>Confirm Required</ModalHeader>
              <ModalBody>
                <p>This modal cannot be dismissed by clicking outside or pressing Escape. You must choose an action.</p>
              </ModalBody>
              <ModalFooter>
                <Button color="secondary" onClick={onClose} testId="modal-demo-non-dismissable-cancel">
                  Cancel
                </Button>
                <Button onClick={onClose} testId="modal-demo-non-dismissable-confirm">
                  Confirm
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  );
}

