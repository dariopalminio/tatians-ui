import { describe, expect, it, vi } from "vitest";
import { act, createEvent, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderToString } from "react-dom/server";
import { Menu } from "./Menu";
import type { MenuItem } from "./Menu.types";
import { axe } from "../../../vitest.setup";

const items: MenuItem[] = [
  { key: "layout", label: "Layout", href: "/" },
  {
    key: "components",
    label: "Components",
    children: [
      { key: "button", label: "Button", href: "/button" },
      { key: "input", label: "Input", href: "/input" },
    ],
  },
  { key: "group-1", label: "Forms", type: "group", children: [{ key: "checkbox", label: "Checkbox" }] },
  { key: "divider-1", label: "", type: "divider" },
  { key: "disabled", label: "Disabled", disabled: true },
];

describe("Menu", () => {
  it("renders root and items", () => {
    render(<Menu items={items} />);

    expect(screen.getByTestId("ui-menu")).toBeInTheDocument();
    expect(screen.getByText("Layout")).toBeInTheDocument();
    expect(screen.getByTestId("ui-menu-toggle-components")).toBeInTheDocument();
  });

  it("supports href and emits payload", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();

    render(<Menu items={items} onSelect={onSelect} />);

    await act(async () => { await user.click(screen.getByTestId("ui-menu-item-layout")); });

    expect(onSelect).toHaveBeenCalledWith(
      expect.objectContaining({
        key: "layout",
        href: "/",
        keyPath: ["layout"],
      }),
    );
  });

  it("prevents native navigation when onSelect handles href items", () => {
    const onSelect = vi.fn();

    render(<Menu items={items} onSelect={onSelect} />);

    const link = screen.getByTestId("ui-menu-item-layout");
    const click = createEvent.click(link);
    fireEvent(link, click);

    expect(click.defaultPrevented).toBe(true);
    expect(onSelect).toHaveBeenCalledTimes(1);
  });

  it("follows accordion behavior for same depth", async () => {
    const user = userEvent.setup();
    const accordionItems: MenuItem[] = [
      {
        key: "a",
        label: "A",
        children: [{ key: "a1", label: "A1" }],
      },
      {
        key: "b",
        label: "B",
        children: [{ key: "b1", label: "B1" }],
      },
    ];

    render(<Menu items={accordionItems} />);

    await act(async () => { await user.click(screen.getByTestId("ui-menu-toggle-a")); });
    expect(screen.getByText("A1")).toBeInTheDocument();

    await act(async () => { await user.click(screen.getByTestId("ui-menu-toggle-b")); });
    const subA = screen.getByText("A1").closest("ul");
    const subB = screen.getByText("B1").closest("ul");

    expect(subA).not.toHaveClass("ui-menu__submenu--open");
    expect(subB).toHaveClass("ui-menu__submenu--open");
  });

  it("prioritizes controlled props over default values", () => {
    render(
      <Menu
        items={items}
        selectedKeys={["input"]}
        defaultSelectedKeys={["layout"]}
        openKeys={["components"]}
        defaultOpenKeys={[]}
      />,
    );

    const inputLink = screen.getByText("Input").closest("a");
    expect(inputLink?.getAttribute("aria-current")).toBe("page");
  });

  it("supports collapsed mode and keeps root visible", () => {
    render(<Menu items={items} collapsed />);

    expect(screen.getByText("Layout")).toBeInTheDocument();
    expect(screen.queryByText("Button")).not.toBeInTheDocument();
  });

  it("supports testId override and default data-testid generation", () => {
    render(<Menu items={items} testId="demo-menu" />);

    expect(screen.getByTestId("demo-menu")).toBeInTheDocument();
    expect(screen.getByTestId("ui-menu-item-layout")).toBeInTheDocument();
    expect(screen.getByTestId("ui-menu-toggle-components")).toBeInTheDocument();
  });

  it("renders startContent and endContent", () => {
    const contentItems: MenuItem[] = [
      {
        key: "with-slots",
        label: "With Slots",
        startContent: <span data-testid="start-slot">S</span>,
        endContent: <span data-testid="end-slot">E</span>,
      },
    ];

    render(<Menu items={contentItems} />);

    expect(screen.getByTestId("start-slot")).toBeInTheDocument();
    expect(screen.getByTestId("end-slot")).toBeInTheDocument();
  });

  it("ignores duplicated keys after first occurrence", () => {
    const duplicateItems: MenuItem[] = [
      { key: "dup", label: "First" },
      { key: "dup", label: "Second" },
    ];

    render(<Menu items={duplicateItems} />);

    expect(screen.getByText("First")).toBeInTheDocument();
    expect(screen.queryByText("Second")).not.toBeInTheDocument();
  });

  it("supports keyboard navigation and submenu control", async () => {
    const user = userEvent.setup();
    render(<Menu items={items} />);

    const layoutItem = screen.getByTestId("ui-menu-item-layout");
    const componentsToggle = screen.getByTestId("ui-menu-toggle-components");

    act(() => { layoutItem.focus(); });
    await act(async () => { await user.keyboard("{ArrowDown}"); });
    expect(componentsToggle).toHaveFocus();

    await act(async () => { await user.keyboard("{ArrowRight}"); });
    expect(componentsToggle).toHaveAttribute("aria-expanded", "true");

    await act(async () => { await user.keyboard("{Escape}"); });
    expect(componentsToggle).toHaveAttribute("aria-expanded", "false");
  });

  it("emits onOpenChange and onSelect snapshots", async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    const onSelect = vi.fn();

    render(<Menu items={items} onOpenChange={onOpenChange} onSelect={onSelect} />);

    await act(async () => { await user.click(screen.getByTestId("ui-menu-toggle-components")); });
    expect(onOpenChange).toHaveBeenCalledWith(["components"]);

    await act(async () => { await user.click(screen.getByTestId("ui-menu-item-layout")); });
    expect(onSelect).toHaveBeenCalledWith(
      expect.objectContaining({
        key: "layout",
        selectedKeysSnapshot: ["layout"],
        openKeysSnapshot: ["components"],
      }),
    );
  });

  it("renders semantic navigation with aria attributes", () => {
    render(<Menu items={items} defaultOpenKeys={["components"]} selectedKeys={["layout"]} />);

    expect(screen.getByRole("navigation")).toBeInTheDocument();
    expect(screen.getByTestId("ui-menu-toggle-components")).toHaveAttribute("aria-controls", "ui-menu-submenu-components");
    expect(screen.getByTestId("ui-menu-item-layout")).toHaveAttribute("aria-current", "page");
  });

  it("has no basic axe violations", async () => {
    const { container } = render(<Menu items={items} defaultOpenKeys={["components"]} />);
    const result = await axe(container, {
      rules: {
        // The menu keeps semantic list structure with decorative separators.
        list: { enabled: false },
      },
    });
    expect(result.violations).toHaveLength(0);
  });

  it("renders on server without throwing", () => {
    const markup = renderToString(<Menu items={items} defaultOpenKeys={["components"]} />);
    expect(markup).toContain("ui-menu");
    expect(markup).toContain("ui-menu-item-layout");
  });
});
