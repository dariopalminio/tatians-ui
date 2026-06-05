import { describe, expect, it, vi } from "vitest";
import { render, screen, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Menu } from "./Menu";
import type { MenuItem } from "./Menu.types";

const items: MenuItem[] = [
  { key: "layout", label: "Layout", href: "/" },
  {
    key: "components",
    label: "Components",
    children: [{ key: "button", label: "Button", href: "/button" }],
  },
];

describe("Menu contract payload", () => {
  it("emits onSelect payload aligned with contract", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();

    render(<Menu items={items} onSelect={onSelect} />);

    await act(async () => { await user.click(screen.getByTestId("ui-menu-item-layout")); });

    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onSelect).toHaveBeenCalledWith(
      expect.objectContaining({
        key: "layout",
        keyPath: ["layout"],
        href: "/",
        source: "mouse",
        selectedKeysSnapshot: ["layout"],
        openKeysSnapshot: expect.any(Array),
      }),
    );
  });

  it("emits onOpenChange payload aligned with contract", async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();

    render(<Menu items={items} onOpenChange={onOpenChange} />);

    await act(async () => { await user.click(screen.getByTestId("ui-menu-toggle-components")); });

    expect(onOpenChange).toHaveBeenCalledWith(["components"]);
  });
});
