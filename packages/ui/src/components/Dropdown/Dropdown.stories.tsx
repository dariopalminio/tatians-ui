import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "../Button";
import { AddIcon, EditIcon, TrashIcon } from "../icons";
import { Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, useDisclosure } from "../Modal";
import { Dropdown } from "./Dropdown";
import type { DropdownProps } from "./types";
import { VALID_PLACEMENTS } from "./types";

const meta: Meta<typeof Dropdown> = {
  title: "Components/Dropdown",
  component: Dropdown,
  parameters: { layout: "padded" },
  args: { placement: "bottom-start" },
  argTypes: {
    children: { control: false },
    placement: { control: "select", options: VALID_PLACEMENTS },
  },
  // Leaves room for the panel, which takes no space in the layout.
  decorators: [
    (Story) => (
      <div style={{ minHeight: "14rem", color: "var(--ui-fg-default)" }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Dropdown>;

/** A button and the actions that do not fit on the screen. */
export const Default: Story = {
  render: (args) => (
    <Dropdown {...args}>
      <Dropdown.Trigger>
        <Button>Actions</Button>
      </Dropdown.Trigger>
      <Dropdown.Menu>
        <Dropdown.Item>Edit</Dropdown.Item>
        <Dropdown.Item>Duplicate</Dropdown.Item>
        <Dropdown.Item color="danger">Delete</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
  ),
};

/** A plain item, one with an icon, a disabled one and a destructive one. */
export const ItemTypes: Story = {
  render: (args) => (
    <Dropdown {...args}>
      <Dropdown.Trigger>
        <Button>Actions</Button>
      </Dropdown.Trigger>
      <Dropdown.Menu>
        <Dropdown.Item>Open</Dropdown.Item>
        <Dropdown.Item startIcon={<EditIcon size={16} />}>Edit</Dropdown.Item>
        <Dropdown.Item startIcon={<AddIcon size={16} />} isDisabled>
          Duplicate
        </Dropdown.Item>
        <Dropdown.Item startIcon={<TrashIcon size={16} />} color="danger">
          Delete
        </Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
  ),
};

/** The panel does not change side when it has no room, so choose the one that fits. */
export const Placements: Story = {
  argTypes: { placement: { control: false } },
  render: (args) => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "6rem", padding: "7rem 6rem" }}>
      {VALID_PLACEMENTS.map((placement) => (
        <Dropdown key={placement} {...args} placement={placement} testId={`dropdown-${placement}`}>
          <Dropdown.Trigger>
            <Button size="sm">{placement}</Button>
          </Dropdown.Trigger>
          <Dropdown.Menu>
            <Dropdown.Item>Edit</Dropdown.Item>
            <Dropdown.Item>Move to another folder</Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown>
      ))}
    </div>
  ),
};

/** Disable the button to keep the menu from opening. */
export const DisabledTrigger: Story = {
  render: (args) => (
    <Dropdown {...args}>
      <Dropdown.Trigger>
        <Button isDisabled>Actions</Button>
      </Dropdown.Trigger>
      <Dropdown.Menu>
        <Dropdown.Item>Edit</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
  ),
};

function ConfirmedDeletion(args: DropdownProps) {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  return (
    <>
      <Dropdown {...args}>
        <Dropdown.Trigger>
          <Button>Actions</Button>
        </Dropdown.Trigger>
        <Dropdown.Menu>
          <Dropdown.Item>Edit</Dropdown.Item>
          <Dropdown.Item color="danger" onAction={onOpen}>
            Delete
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown>
      <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader>Delete the report</ModalHeader>
              <ModalBody>This action cannot be undone.</ModalBody>
              <ModalFooter>
                <Button color="default" onClick={onClose}>
                  Cancel
                </Button>
                <Button color="danger" onClick={onClose}>
                  Delete
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  );
}

/** The dialog that an action opens keeps the focus, and returns it to the button when it closes. */
export const WithConfirmation: Story = {
  render: (args) => <ConfirmedDeletion {...args} />,
};
