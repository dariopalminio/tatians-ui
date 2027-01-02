import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "../Button";
import { Tab } from "./Tab";
import { TabList } from "./TabList";
import { TabPanel } from "./TabPanel";
import { Tabs } from "./Tabs";
import type { TabsProps } from "./types";
import { VALID_COLORS, VALID_ORIENTATIONS, VALID_SIZES, VALID_VARIANTS } from "./types";

const meta: Meta<typeof Tabs> = {
  title: "Components/Tabs",
  component: Tabs,
  parameters: { layout: "padded" },
  args: {
    variant: "underlined",
    size: "md",
    color: "primary",
    orientation: "horizontal",
  },
  argTypes: {
    children: { control: false },
    selectedKey: { control: false },
    defaultSelectedKey: { control: false },
    variant: { control: "select", options: VALID_VARIANTS },
    size: { control: "select", options: VALID_SIZES },
    color: { control: "select", options: VALID_COLORS },
    orientation: { control: "select", options: VALID_ORIENTATIONS },
  },
  // The panel takes the color of the text around it.
  decorators: [
    (Story) => (
      <div style={{ color: "var(--ui-fg-default)", fontFamily: "var(--ui-font-family)" }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Tabs>;

interface ProductTabsProps extends Omit<TabsProps, "children"> {
  /** Accessible name of the tab list. */
  name?: string;
}

/** Three tabs with their panels. The last one is disabled. */
function ProductTabs({ name = "Product information", ...props }: ProductTabsProps) {
  return (
    <Tabs defaultSelectedKey="summary" {...props}>
      <TabList aria-label={name}>
        <Tab tabKey="summary">Summary</Tab>
        <Tab tabKey="details">Details</Tab>
        <Tab tabKey="reviews" isDisabled>
          Reviews
        </Tab>
      </TabList>
      <TabPanel tabKey="summary">What the product is for.</TabPanel>
      <TabPanel tabKey="details">Its size, its weight and its materials.</TabPanel>
      <TabPanel tabKey="reviews">What its buyers say.</TabPanel>
    </Tabs>
  );
}

const columnStyle = { display: "flex", flexDirection: "column", gap: "2rem" } as const;

/** Click a tab, or move between them with the arrow keys, Home and End. */
export const Default: Story = {
  render: ({ children: _children, ...args }) => <ProductTabs {...args} />,
};

/** The variant changes the list, and how the selected tab stands out from the rest. */
export const Variants: Story = {
  argTypes: { variant: { control: false } },
  render: ({ children: _children, ...args }) => (
    <div style={columnStyle}>
      {VALID_VARIANTS.map((variant) => (
        <ProductTabs
          key={variant}
          {...args}
          variant={variant}
          name={variant}
          testId={`tabs-${variant}`}
        />
      ))}
    </div>
  ),
};

/** The tabs have the same heights as the buttons. */
export const Sizes: Story = {
  argTypes: { size: { control: false } },
  render: ({ children: _children, ...args }) => (
    <div style={columnStyle}>
      {VALID_SIZES.map((size) => (
        <ProductTabs key={size} {...args} size={size} name={size} testId={`tabs-${size}`} />
      ))}
    </div>
  ),
};

/** The color is the one of the selected tab. */
export const Colors: Story = {
  args: { variant: "solid" },
  argTypes: { color: { control: false } },
  render: ({ children: _children, ...args }) => (
    <div style={columnStyle}>
      {VALID_COLORS.map((color) => (
        <ProductTabs key={color} {...args} color={color} name={color} testId={`tabs-${color}`} />
      ))}
    </div>
  ),
};

/** The up and down arrow keys move along vertical tabs. */
export const Vertical: Story = {
  args: { orientation: "vertical" },
  render: ({ children: _children, ...args }) => <ProductTabs {...args} />,
};

function ControlledTabs(props: Omit<TabsProps, "children">) {
  const [selectedKey, setSelectedKey] = useState("summary");
  return (
    <div style={{ ...columnStyle, gap: "1rem" }}>
      <div>
        <Button size="sm" onClick={() => setSelectedKey("details")}>
          Go to the details
        </Button>
      </div>
      <ProductTabs {...props} selectedKey={selectedKey} onSelectionChange={setSelectedKey} />
    </div>
  );
}

/** With `selectedKey`, the selection is yours: update it from `onSelectionChange`. */
export const Controlled: Story = {
  render: ({ children: _children, ...args }) => <ControlledTabs {...args} />,
};
