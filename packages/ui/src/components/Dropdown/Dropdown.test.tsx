import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent, { type UserEvent } from "@testing-library/user-event";
import type { ReactElement, ReactNode } from "react";
import { axe } from "../../../vitest.setup";
import { Button } from "../Button";
import { Dropdown } from "./Dropdown";
import type { DropdownItemColor, DropdownPlacement, DropdownProps } from "./types";
import { VALID_ITEM_COLORS, VALID_PLACEMENTS } from "./types";

// Tests whose title is a full sentence ("A dropdown…") verify the @unit scenario of
// dropdown.feature with that name: keep both in sync (`pnpm lint:spec`).

const { Trigger, Menu, Item } = Dropdown;

interface SetupOptions extends Partial<DropdownProps> {
  trigger?: ReactElement;
  menuClassName?: string;
}

/** A Dropdown with the trigger "Actions" and the given items. */
function dropdownWith(
  items: ReactNode,
  { trigger = <Button>Actions</Button>, menuClassName, ...props }: SetupOptions = {}
) {
  return (
    <Dropdown {...props}>
      <Trigger>{trigger}</Trigger>
      <Menu className={menuClassName}>{items}</Menu>
    </Dropdown>
  );
}

const trigger = () => screen.getByRole("button", { name: "Actions" });
const item = (name: string) => screen.getByRole("menuitem", { name });
const queryMenu = () => screen.queryByRole("menu");

/** Renders the Dropdown and opens its menu with a click. */
async function openDropdownWith(items: ReactNode, options?: SetupOptions) {
  const user = userEvent.setup();
  render(dropdownWith(items, options));
  await user.click(trigger());
  return user;
}

describe("Dropdown", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  // ─── Opening ─────────────────────────────────────────────────────────────

  describe("opening", () => {
    it("shows only the trigger until it is clicked", async () => {
      const user = userEvent.setup();
      render(dropdownWith(<Item>Edit</Item>));
      expect(trigger()).toHaveAttribute("aria-haspopup", "menu");
      expect(trigger()).toHaveAttribute("aria-expanded", "false");
      expect(queryMenu()).not.toBeInTheDocument();
      expect(screen.queryByText("Edit")).not.toBeInTheDocument();

      await user.click(trigger());
      expect(trigger()).toHaveAttribute("aria-expanded", "true");
      expect(screen.getByRole("menu", { name: "Actions" })).toBeInTheDocument();
      expect(item("Edit")).toBeInTheDocument();
    });

    it.each(["{Enter}", " "])("opens with the key '%s' on the trigger", async (key) => {
      const user = userEvent.setup();
      render(dropdownWith(<Item>Edit</Item>));
      await user.tab();
      await user.keyboard(key);
      expect(queryMenu()).toBeInTheDocument();
    });

    it("closes with a second click on the trigger, which gets the focus", async () => {
      const user = await openDropdownWith(<Item>Edit</Item>);
      await user.click(trigger());
      expect(queryMenu()).not.toBeInTheDocument();
      expect(trigger()).toHaveAttribute("aria-expanded", "false");
      expect(trigger()).toHaveFocus();
    });

    it("focuses the first available item", async () => {
      await openDropdownWith(
        <>
          <Item isDisabled>Edit</Item>
          <Item>Duplicate</Item>
        </>
      );
      expect(item("Duplicate")).toHaveFocus();
    });

    it("focuses the panel when no item is available", async () => {
      await openDropdownWith(<Item isDisabled>Edit</Item>);
      expect(queryMenu()).toHaveFocus();
    });
  });

  // ─── Trigger ─────────────────────────────────────────────────────────────

  describe("trigger", () => {
    it("keeps the id of its button, which names the menu", async () => {
      await openDropdownWith(<Item>Edit</Item>, { trigger: <Button id="row-7">Actions</Button> });
      expect(trigger()).toHaveAttribute("id", "row-7");
      expect(queryMenu()).toHaveAttribute("aria-labelledby", "row-7");
    });

    it("runs the onClick of its button before its own", () => {
      const focusedOnClick: (Element | null)[] = [];
      const handleClick = () => focusedOnClick.push(document.activeElement);
      render(
        dropdownWith(<Item>Edit</Item>, { trigger: <Button onClick={handleClick}>Actions</Button> })
      );
      // `fireEvent` and not `userEvent`, whose mouse press would move the focus by itself
      fireEvent.click(trigger());
      const openedItem = item("Edit");
      fireEvent.click(trigger());
      // By the second click, the Dropdown had not yet returned the focus to the trigger
      expect(focusedOnClick).toEqual([document.body, openedItem]);
      expect(trigger()).toHaveFocus();
    });

    it("runs the onKeyDown of its button", () => {
      const handleKeyDown = vi.fn();
      render(
        dropdownWith(<Item>Edit</Item>, {
          trigger: <Button onKeyDown={handleKeyDown}>Actions</Button>,
        })
      );
      fireEvent.keyDown(trigger(), { key: "Enter", repeat: true });
      expect(handleKeyDown).toHaveBeenCalledTimes(1);
    });

    it("does not submit the form around it", () => {
      render(dropdownWith(<Item>Edit</Item>));
      expect(trigger()).toHaveAttribute("type", "button");
    });

    it("keeps the type of its button", () => {
      render(dropdownWith(<Item>Edit</Item>, { trigger: <button type="submit">Actions</button> }));
      expect(trigger()).toHaveAttribute("type", "submit");
    });
  });

  // ─── Running an item ─────────────────────────────────────────────────────

  describe("running an item", () => {
    const WAYS: [string, (user: UserEvent, name: string) => Promise<void>][] = [
      ["a click", (user, name) => user.click(item(name))],
      ["Enter", (user) => user.keyboard("{Enter}")],
      ["Space", (user) => user.keyboard(" ")],
    ];

    it.each(WAYS)("with %s runs its action once and closes the menu", async (_way, run) => {
      const edit = vi.fn();
      const remove = vi.fn();
      const user = await openDropdownWith(
        <>
          <Item onAction={edit}>Edit</Item>
          <Item onAction={remove}>Delete</Item>
        </>
      );
      await run(user, "Edit");
      expect(edit).toHaveBeenCalledTimes(1);
      expect(edit).toHaveBeenCalledWith();
      expect(remove).not.toHaveBeenCalled();
      expect(queryMenu()).not.toBeInTheDocument();
      expect(trigger()).toHaveFocus();
    });

    it("returns the focus to the trigger before running the action", async () => {
      let focusedOnAction: Element | null = null;
      const user = await openDropdownWith(
        <Item onAction={() => (focusedOnAction = document.activeElement)}>Edit</Item>
      );
      await user.click(item("Edit"));
      expect(focusedOnAction).toBe(trigger());
    });

    it("leaves the focus where the action moves it", async () => {
      render(<input aria-label="Name" />);
      const name = screen.getByLabelText("Name");
      const user = await openDropdownWith(<Item onAction={() => name.focus()}>Rename</Item>);
      await user.click(item("Rename"));
      expect(queryMenu()).not.toBeInTheDocument();
      expect(name).toHaveFocus();
    });

    it("closes the menu even if the item has no action", async () => {
      const user = await openDropdownWith(<Item>Edit</Item>);
      await user.click(item("Edit"));
      expect(queryMenu()).not.toBeInTheDocument();
    });

    it("does not happen with the key that opened the menu, while it is held down", async () => {
      const edit = vi.fn();
      await openDropdownWith(<Item onAction={edit}>Edit</Item>);
      // `userEvent` does not mark the repeated presses of a held key
      fireEvent.keyDown(item("Edit"), { key: "Enter", repeat: true });
      fireEvent.keyDown(item("Edit"), { key: " ", repeat: true });
      expect(edit).not.toHaveBeenCalled();
      expect(queryMenu()).toBeInTheDocument();
    });

    it.each(["Enter", " "])(
      "does not open the menu again while its key '%s' is held down",
      async (key) => {
        const user = await openDropdownWith(<Item>Edit</Item>);
        await user.click(item("Edit"));
        // The trigger has the focus now, so it gets the repeated presses. `fireEvent` returns
        // false when their default effect, a click on the button, is prevented
        expect(trigger()).toHaveFocus();
        expect(fireEvent.keyDown(trigger(), { key, repeat: true })).toBe(false);
        expect(fireEvent.keyDown(trigger(), { key })).toBe(true);
      }
    );

    it("A disabled item ignores Enter and Space", async () => {
      const edit = vi.fn();
      const duplicate = vi.fn();
      await openDropdownWith(
        <>
          <Item onAction={edit}>Edit</Item>
          <Item isDisabled onAction={duplicate}>
            Duplicate
          </Item>
        </>
      );
      // `fireEvent` and not `userEvent`, which types on the focused item: a disabled one never is
      fireEvent.keyDown(item("Duplicate"), { key: "Enter" });
      fireEvent.keyDown(item("Duplicate"), { key: " " });
      expect(duplicate).not.toHaveBeenCalled();
      expect(edit).not.toHaveBeenCalled();
      expect(queryMenu()).toBeInTheDocument();
    });

    it("does not happen with a click on a disabled item", async () => {
      const duplicate = vi.fn();
      const user = await openDropdownWith(
        <Item isDisabled onAction={duplicate}>
          Duplicate
        </Item>
      );
      await user.click(item("Duplicate"));
      expect(duplicate).not.toHaveBeenCalled();
      expect(queryMenu()).toBeInTheDocument();
    });
  });

  // ─── Moving between items ────────────────────────────────────────────────

  describe("moving between items", () => {
    /** Presses each key and returns the names of the items that get the focus. */
    async function focusedAfter(user: UserEvent, keys: string[]) {
      const focused: (string | null)[] = [];
      for (const key of keys) {
        await user.keyboard(`{${key}}`);
        focused.push(document.activeElement?.textContent ?? null);
      }
      return focused;
    }

    const ITEMS = (
      <>
        <Item isDisabled>Open</Item>
        <Item>Edit</Item>
        <Item isDisabled>Duplicate</Item>
        <Item>Move</Item>
        <Item>Delete</Item>
        <Item isDisabled>Archive</Item>
      </>
    );

    it("the arrows skip the disabled items and wrap around", async () => {
      const user = await openDropdownWith(ITEMS);
      expect(item("Edit")).toHaveFocus();
      const down = ["ArrowDown", "ArrowDown", "ArrowDown"];
      expect(await focusedAfter(user, down)).toEqual(["Move", "Delete", "Edit"]);
      const up = ["ArrowUp", "ArrowUp", "ArrowUp"];
      expect(await focusedAfter(user, up)).toEqual(["Delete", "Move", "Edit"]);
    });

    it("Home and End go to the first and to the last available item", async () => {
      const user = await openDropdownWith(ITEMS);
      expect(await focusedAfter(user, ["End", "Home"])).toEqual(["Delete", "Edit"]);
    });

    it("follows the visible order of the items that appear later or come in a component", async () => {
      const SharingItems = () => (
        <>
          <Item>Copy link</Item>
          <Item>Send</Item>
        </>
      );
      const items = (canEdit: boolean) =>
        dropdownWith(
          <>
            <Item>Open</Item>
            {canEdit && <Item>Edit</Item>}
            <SharingItems />
          </>
        );
      const user = userEvent.setup();
      const { rerender } = render(items(false));
      await user.click(trigger());
      rerender(items(true));
      const down = ["ArrowDown", "ArrowDown", "ArrowDown", "ArrowDown"];
      expect(await focusedAfter(user, down)).toEqual(["Edit", "Copy link", "Send", "Open"]);
    });

    it("leaves the focus on the panel when no item is available", async () => {
      const user = await openDropdownWith(<Item isDisabled>Edit</Item>);
      for (const key of ["ArrowDown", "ArrowUp", "Home", "End"]) {
        await user.keyboard(`{${key}}`);
        expect(queryMenu()).toHaveFocus();
      }
    });

    it("starts from either end when the focus is on the panel", async () => {
      const items = (isDisabled: boolean) =>
        dropdownWith(
          <>
            <Item isDisabled={isDisabled}>Edit</Item>
            <Item isDisabled={isDisabled}>Move</Item>
            <Item isDisabled={isDisabled}>Delete</Item>
          </>
        );
      const user = userEvent.setup();
      const { rerender } = render(items(true));
      await user.click(trigger());
      rerender(items(false));
      expect(await focusedAfter(user, ["ArrowDown"])).toEqual(["Edit"]);
      screen.getByRole("menu").focus();
      expect(await focusedAfter(user, ["ArrowUp"])).toEqual(["Delete"]);
    });

    it("does not scroll the page", async () => {
      await openDropdownWith(ITEMS);
      for (const key of ["ArrowDown", "ArrowUp", "Home", "End"]) {
        // `fireEvent` returns false when the default effect of the key is prevented
        expect(fireEvent.keyDown(item("Edit"), { key })).toBe(false);
      }
    });
  });

  // ─── Typing to find an item ──────────────────────────────────────────────

  describe("typing to find an item", () => {
    const ITEMS = (
      <>
        <Item>Editar</Item>
        <Item>Duplicar</Item>
        <Item>Eliminar</Item>
      </>
    );

    afterEach(() => {
      vi.useRealTimers();
    });

    /** Types "e", lets the time pass and types "d". "Editar" is the match for "ed". */
    async function typeWithPause(milliseconds: number) {
      vi.useFakeTimers();
      const user = userEvent.setup({ delay: null });
      render(dropdownWith(ITEMS));
      await user.click(trigger());
      expect(item("Editar")).toHaveFocus();
      await user.keyboard("e");
      expect(item("Eliminar")).toHaveFocus();
      vi.advanceTimersByTime(milliseconds);
      await user.keyboard("d");
    }

    it("A pause while typing starts a new search", async () => {
      await typeWithPause(1001);
      expect(item("Duplicar")).toHaveFocus();
    });

    it("the letters typed in less than one second are a single text", async () => {
      await typeWithPause(999);
      expect(item("Editar")).toHaveFocus();
    });

    it("skips the disabled items", async () => {
      const user = await openDropdownWith(
        <>
          <Item>Edit</Item>
          <Item isDisabled>Duplicate</Item>
          <Item>Download</Item>
        </>
      );
      await user.keyboard("d");
      expect(item("Download")).toHaveFocus();
    });

    it("leaves the focus where it was without a match", async () => {
      const user = await openDropdownWith(ITEMS);
      await user.keyboard("z");
      expect(item("Editar")).toHaveFocus();
    });

    it("looks for the text of a label with markup, without its icon", async () => {
      const user = await openDropdownWith(
        <>
          <Item>Edit</Item>
          <Item startIcon={<span>x</span>} testId="delete">
            <b>De</b>lete
          </Item>
        </>
      );
      await user.keyboard("x");
      expect(item("Edit")).toHaveFocus();
      vi.useFakeTimers({ now: Date.now() + 1000 }); // a new search
      await userEvent.setup({ delay: null }).keyboard("del");
      // By testId: happy-dom takes the <b> for a block, and reads the name as "De lete"
      expect(screen.getByTestId("delete")).toHaveFocus();
    });

    it.each(["ctrlKey", "altKey", "metaKey"])("ignores the shortcuts with %s", async (modifier) => {
      await openDropdownWith(ITEMS);
      // `fireEvent` returns true when the browser can still handle the shortcut
      expect(fireEvent.keyDown(item("Editar"), { key: "d", [modifier]: true })).toBe(true);
      expect(item("Editar")).toHaveFocus();
    });
  });

  // ─── Closing from the keyboard ───────────────────────────────────────────

  describe("closing from the keyboard", () => {
    /** The Dropdown between two fields, with the menu open. */
    async function openBetweenFields() {
      const edit = vi.fn();
      const user = userEvent.setup();
      render(
        <>
          <input aria-label="Before" />
          {dropdownWith(<Item onAction={edit}>Edit</Item>)}
          <input aria-label="After" />
        </>
      );
      await user.click(trigger());
      return { user, edit };
    }

    it("Escape returns the focus to the trigger without running any action", async () => {
      const { user, edit } = await openBetweenFields();
      await user.keyboard("{Escape}");
      expect(queryMenu()).not.toBeInTheDocument();
      expect(trigger()).toHaveFocus();
      expect(edit).not.toHaveBeenCalled();
    });

    it("Escape does not reach the document, where a Modal around it listens", async () => {
      const { user } = await openBetweenFields();
      const handleKeyDown = vi.fn();
      document.addEventListener("keydown", handleKeyDown);
      await user.keyboard("{Escape}");
      expect(handleKeyDown).not.toHaveBeenCalled();
      // The next one does: the menu is already closed
      await user.keyboard("{Escape}");
      expect(handleKeyDown).toHaveBeenCalledTimes(1);
      document.removeEventListener("keydown", handleKeyDown);
    });

    it("Tab moves the focus to the element after the trigger", async () => {
      const { user, edit } = await openBetweenFields();
      await user.tab();
      expect(queryMenu()).not.toBeInTheDocument();
      expect(screen.getByLabelText("After")).toHaveFocus();
      expect(edit).not.toHaveBeenCalled();
    });

    it("Shift+Tab returns the focus to the trigger", async () => {
      const { user, edit } = await openBetweenFields();
      await user.tab({ shift: true });
      expect(queryMenu()).not.toBeInTheDocument();
      expect(trigger()).toHaveFocus();
      expect(edit).not.toHaveBeenCalled();
    });

    it("Tab leaves the focus where a focus trap has already moved it", async () => {
      const { user } = await openBetweenFields();
      const trapFocus = (event: KeyboardEvent) => {
        event.preventDefault();
        screen.getByLabelText("Before").focus();
      };
      document.addEventListener("keydown", trapFocus, true);
      await user.tab();
      document.removeEventListener("keydown", trapFocus, true);
      expect(queryMenu()).not.toBeInTheDocument();
      expect(screen.getByLabelText("Before")).toHaveFocus();
    });
  });

  // ─── Mouse ───────────────────────────────────────────────────────────────

  describe("clicks outside", () => {
    /** The Dropdown in a container that stops the clicks, as the dialog of a Modal does. */
    async function openInDialog() {
      const edit = vi.fn();
      const save = vi.fn();
      const user = userEvent.setup();
      render(
        <div role="presentation" onClick={(event) => event.stopPropagation()}>
          {dropdownWith(<Item onAction={edit}>Edit</Item>)}
          <p>Monthly report</p>
          <input aria-label="Name" />
          <button onClick={save}>Save</button>
        </div>
      );
      await user.click(trigger());
      return { user, edit, save };
    }

    it("close the menu and return the focus to the trigger", async () => {
      const { user, edit } = await openInDialog();
      await user.click(screen.getByText("Monthly report"));
      expect(queryMenu()).not.toBeInTheDocument();
      expect(trigger()).toHaveFocus();
      expect(edit).not.toHaveBeenCalled();
    });

    it("leave the focus on the element clicked, which responds as usual", async () => {
      const { user, save } = await openInDialog();
      await user.click(screen.getByRole("button", { name: "Save" }));
      expect(queryMenu()).not.toBeInTheDocument();
      expect(screen.getByRole("button", { name: "Save" })).toHaveFocus();
      expect(save).toHaveBeenCalledTimes(1);
    });

    it("return the focus to the trigger if it was still on an item", async () => {
      await openInDialog();
      // `fireEvent` has no mouse press, so the focus does not move, as in a toolbar that prevents it
      fireEvent.click(screen.getByRole("button", { name: "Save" }));
      expect(queryMenu()).not.toBeInTheDocument();
      expect(trigger()).toHaveFocus();
    });

    it("are ignored once the menu is closed", async () => {
      const { user } = await openInDialog();
      await user.keyboard("{Escape}");
      await user.click(screen.getByText("Monthly report"));
      expect(document.body).toHaveFocus();
    });

    it("are no longer listened to after unmounting the open Dropdown", async () => {
      const clickListeners = new Set<unknown>();
      vi.spyOn(document, "addEventListener").mockImplementation((type, listener) => {
        if (type === "click") clickListeners.add(listener);
      });
      vi.spyOn(document, "removeEventListener").mockImplementation((type, listener) => {
        if (type === "click") clickListeners.delete(listener);
      });
      const { unmount } = render(dropdownWith(<Item>Edit</Item>));
      fireEvent.click(trigger());
      expect(clickListeners.size).toBe(1);
      unmount();
      expect(clickListeners.size).toBe(0);
    });
  });

  describe("clicks inside", () => {
    it("keep the menu open and the focus where it was, unless they run an item", async () => {
      const user = await openDropdownWith(
        <>
          <Item>Edit</Item>
          <Item isDisabled>Duplicate</Item>
        </>
      );
      await user.click(item("Duplicate"));
      expect(item("Edit")).toHaveFocus();
      await user.click(screen.getByRole("menu"));
      expect(item("Edit")).toHaveFocus();
    });
  });

  // ─── Options ─────────────────────────────────────────────────────────────

  describe("options", () => {
    it.each(VALID_PLACEMENTS)("applies the class of placement='%s'", async (placement) => {
      await openDropdownWith(<Item>Edit</Item>, { placement });
      expect(queryMenu()).toHaveClass("ui-dropdown__menu", `ui-dropdown__menu--${placement}`);
    });

    it("opens below the trigger by default, aligned with its start", async () => {
      await openDropdownWith(<Item>Edit</Item>);
      expect(queryMenu()).toHaveClass("ui-dropdown__menu--bottom-start");
    });

    it.each(VALID_ITEM_COLORS)("applies the class of color='%s'", async (color) => {
      await openDropdownWith(<Item color={color}>Edit</Item>);
      expect(item("Edit")).toHaveClass("ui-dropdown__item", `ui-dropdown__item--${color}`);
    });

    it("An item without a color is shown as default", async () => {
      await openDropdownWith(<Item>Edit</Item>);
      expect(item("Edit")).toHaveClass("ui-dropdown__item--default");
      expect(item("Edit")).not.toHaveClass("ui-dropdown__item--danger");
    });

    describe("when they are not valid", () => {
      const placement = "center" as unknown as DropdownPlacement;
      const color = "info" as unknown as DropdownItemColor;
      let warn: ReturnType<typeof vi.spyOn>;

      beforeEach(() => {
        warn = vi.spyOn(console, "warn").mockImplementation(() => {});
      });

      it("falls back to the default placement and color, and warns", async () => {
        await openDropdownWith(<Item color={color}>Edit</Item>, { placement });
        expect(queryMenu()).toHaveClass("ui-dropdown__menu--bottom-start");
        expect(queryMenu()).not.toHaveClass("ui-dropdown__menu--center");
        expect(item("Edit")).toHaveClass("ui-dropdown__item--default");
        expect(item("Edit")).not.toHaveClass("ui-dropdown__item--info");
        expect(warn).toHaveBeenCalledWith(
          'Invalid Dropdown placement: "center". Using "bottom-start".'
        );
        expect(warn).toHaveBeenCalledWith('Invalid Dropdown.Item color: "info". Using "default".');
      });

      it("does not warn in production", async () => {
        vi.stubEnv("NODE_ENV", "production");
        await openDropdownWith(<Item color={color}>Edit</Item>, { placement });
        expect(queryMenu()).toHaveClass("ui-dropdown__menu--bottom-start");
        expect(item("Edit")).toHaveClass("ui-dropdown__item--default");
        expect(warn).not.toHaveBeenCalled();
      });
    });
  });

  // ─── DOM and testing ─────────────────────────────────────────────────────

  describe("elements", () => {
    it("A dropdown has default identifiers", async () => {
      await openDropdownWith(<Item>Edit</Item>);
      expect(screen.getByTestId("ui-dropdown")).toContainElement(trigger());
      expect(screen.getByTestId("ui-dropdown-menu")).toBe(queryMenu());
      expect(screen.getByTestId("ui-dropdown-item")).toBe(item("Edit"));
    });

    it("A dropdown uses the identifier given by its consumer", async () => {
      await openDropdownWith(<Item>Edit</Item>, { testId: "users-row-actions" });
      expect(screen.getByTestId("users-row-actions")).toContainElement(trigger());
      expect(screen.getByTestId("users-row-actions-menu")).toBe(queryMenu());
      expect(screen.getByTestId("users-row-actions-item")).toBe(item("Edit"));
      expect(screen.queryByTestId("ui-dropdown")).not.toBeInTheDocument();
    });

    it("A dropdown item uses its own identifier", async () => {
      await openDropdownWith(<Item testId="users-row-delete">Delete</Item>);
      expect(screen.getByTestId("users-row-delete")).toBe(item("Delete"));
      expect(screen.queryByTestId("ui-dropdown-item")).not.toBeInTheDocument();
    });

    it("add the classes of the consumer to their own", async () => {
      await openDropdownWith(<Item className="my-item">Edit</Item>, {
        className: "my-root",
        menuClassName: "my-menu",
      });
      expect(screen.getByTestId("ui-dropdown")).toHaveClass("ui-dropdown", "my-root");
      expect(queryMenu()).toHaveClass("ui-dropdown__menu", "my-menu");
      expect(item("Edit")).toHaveClass("ui-dropdown__item", "my-item");
    });

    it.each([
      ["Dropdown.Trigger", <Trigger key="trigger">{<button>Actions</button>}</Trigger>],
      ["Dropdown.Menu", <Menu key="menu">Edit</Menu>],
      ["Dropdown.Item", <Item key="item">Edit</Item>],
    ])("%s cannot be used outside a Dropdown", (_name, part) => {
      vi.spyOn(console, "error").mockImplementation(() => {}); // React logs the error too
      expect(() => render(part)).toThrow("must be used within <Dropdown>");
    });
  });

  // ─── Accessibility ───────────────────────────────────────────────────────

  describe("accessibility", () => {
    it("exposes only the disabled items as disabled, and keeps the focus out of them", async () => {
      await openDropdownWith(
        <>
          <Item>Edit</Item>
          <Item isDisabled>Duplicate</Item>
        </>
      );
      expect(item("Edit")).not.toHaveAttribute("aria-disabled");
      expect(item("Edit")).toHaveAttribute("tabindex", "-1");
      expect(item("Duplicate")).toHaveAttribute("aria-disabled", "true");
      expect(item("Duplicate")).not.toHaveAttribute("tabindex");
    });

    it("leaves the icon out of the name of the item", async () => {
      await openDropdownWith(
        <Item startIcon={<svg role="img" aria-label="Pencil" data-testid="icon" />}>Edit</Item>
      );
      expect(item("Edit")).toContainElement(screen.getByTestId("icon"));
      expect(screen.queryByRole("img")).not.toBeInTheDocument();
    });

    it("has no axe violations, closed or open", async () => {
      const user = userEvent.setup();
      const { container } = render(
        dropdownWith(
          <>
            <Item startIcon={<svg />}>Edit</Item>
            <Item isDisabled>Duplicate</Item>
            <Item color="danger">Delete</Item>
          </>
        )
      );
      expect((await axe(container)).violations).toEqual([]);
      await user.click(trigger());
      expect(queryMenu()).toBeInTheDocument();
      expect((await axe(container)).violations).toEqual([]);
    });
  });
});
