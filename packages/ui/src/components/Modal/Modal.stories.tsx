import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Modal } from "./Modal";
import { ModalContent } from "./ModalContent";
import { ModalHeader } from "./ModalHeader";
import { ModalBody } from "./ModalBody";
import { ModalFooter } from "./ModalFooter";
import { useDisclosure } from "./useDisclosure";

const meta: Meta<typeof Modal> = {
  title: "Components/Modal",
  component: Modal,
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: "select",
      options: ["xs", "sm", "md", "lg", "xl", "2xl", "3xl", "4xl", "5xl", "full"],
    },
    placement: {
      control: "select",
      options: ["auto", "top", "bottom", "center", "top-center", "bottom-center"],
    },
    scrollBehavior: {
      control: "select",
      options: ["inside", "outside"],
    },
    backdrop: {
      control: "select",
      options: ["transparent", "opaque", "blur"],
    },
    isDismissable: { control: "boolean" },
    isKeyboardDismissDisabled: { control: "boolean" },
  },
};

export default meta;
type Story = StoryObj<typeof Modal>;

function ModalDemo(args: Partial<Parameters<typeof Modal>[0]>) {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  return (
    <>
      <button onClick={onOpen}>Open Modal</button>
      <Modal isOpen={isOpen} onOpenChange={onOpenChange} {...args}>
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader>Modal Title</ModalHeader>
              <ModalBody>
                <p>Modal body content goes here. You can put any React content inside.</p>
              </ModalBody>
              <ModalFooter>
                <button onClick={onClose} style={{ marginRight: "8px" }}>
                  Cancel
                </button>
                <button onClick={onClose}>Confirm</button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  );
}

export const Default: Story = {
  render: (args) => <ModalDemo {...args} />,
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
      {(["xs", "sm", "md", "lg", "xl", "2xl"] as const).map((size) => {
        function SizeModal() {
          const { isOpen, onOpen, onOpenChange } = useDisclosure();
          return (
            <>
              <button onClick={onOpen}>{size}</button>
              <Modal isOpen={isOpen} onOpenChange={onOpenChange} size={size}>
                <ModalContent>
                  {(onClose) => (
                    <>
                      <ModalHeader>Size: {size}</ModalHeader>
                      <ModalBody>This modal uses size "{size}".</ModalBody>
                      <ModalFooter>
                        <button onClick={onClose}>Close</button>
                      </ModalFooter>
                    </>
                  )}
                </ModalContent>
              </Modal>
            </>
          );
        }
        return <SizeModal key={size} />;
      })}
    </div>
  ),
};

export const Placements: Story = {
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
      {(["auto", "top", "bottom", "center", "top-center", "bottom-center"] as const).map(
        (placement) => {
          function PlacementModal() {
            const { isOpen, onOpen, onOpenChange } = useDisclosure();
            return (
              <>
                <button onClick={onOpen}>{placement}</button>
                <Modal isOpen={isOpen} onOpenChange={onOpenChange} placement={placement}>
                  <ModalContent>
                    {(onClose) => (
                      <>
                        <ModalHeader>Placement: {placement}</ModalHeader>
                        <ModalBody>Modal placed at "{placement}".</ModalBody>
                        <ModalFooter>
                          <button onClick={onClose}>Close</button>
                        </ModalFooter>
                      </>
                    )}
                  </ModalContent>
                </Modal>
              </>
            );
          }
          return <PlacementModal key={placement} />;
        }
      )}
    </div>
  ),
};

export const BackdropVariants: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "8px" }}>
      {(["transparent", "opaque", "blur"] as const).map((backdrop) => {
        function BackdropModal() {
          const { isOpen, onOpen, onOpenChange } = useDisclosure();
          return (
            <>
              <button onClick={onOpen}>{backdrop}</button>
              <Modal isOpen={isOpen} onOpenChange={onOpenChange} backdrop={backdrop}>
                <ModalContent>
                  {(onClose) => (
                    <>
                      <ModalHeader>Backdrop: {backdrop}</ModalHeader>
                      <ModalBody>Backdrop style is "{backdrop}".</ModalBody>
                      <ModalFooter>
                        <button onClick={onClose}>Close</button>
                      </ModalFooter>
                    </>
                  )}
                </ModalContent>
              </Modal>
            </>
          );
        }
        return <BackdropModal key={backdrop} />;
      })}
    </div>
  ),
};

export const NonDismissable: Story = {
  render: () => {
    function NonDismissableModal() {
      const { isOpen, onOpen, onOpenChange } = useDisclosure();
      return (
        <>
          <button onClick={onOpen}>Open (non-dismissable)</button>
          <Modal
            isOpen={isOpen}
            onOpenChange={onOpenChange}
            isDismissable={false}
            isKeyboardDismissDisabled
          >
            <ModalContent>
              {(onClose) => (
                <>
                  <ModalHeader>Confirm Action</ModalHeader>
                  <ModalBody>You must click a button to close this modal.</ModalBody>
                  <ModalFooter>
                    <button onClick={onClose}>Cancel</button>
                    <button onClick={onClose}>Confirm</button>
                  </ModalFooter>
                </>
              )}
            </ModalContent>
          </Modal>
        </>
      );
    }
    return <NonDismissableModal />;
  },
};

export const ScrollInside: Story = {
  render: () => {
    function ScrollInsideModal() {
      const { isOpen, onOpen, onOpenChange } = useDisclosure();
      return (
        <>
          <button onClick={onOpen}>Open scrollable modal</button>
          <Modal isOpen={isOpen} onOpenChange={onOpenChange} scrollBehavior="inside" size="md">
            <ModalContent>
              {(onClose) => (
                <>
                  <ModalHeader>Scrollable Body</ModalHeader>
                  <ModalBody>
                    {Array.from({ length: 20 }, (_, i) => (
                      <p key={i}>Content line {i + 1} — scrolls inside the dialog.</p>
                    ))}
                  </ModalBody>
                  <ModalFooter>
                    <button onClick={onClose}>Close</button>
                  </ModalFooter>
                </>
              )}
            </ModalContent>
          </Modal>
        </>
      );
    }
    return <ScrollInsideModal />;
  },
};
