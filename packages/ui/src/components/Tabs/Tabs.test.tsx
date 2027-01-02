import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { StrictMode, useState, type ReactElement, type ReactNode } from "react";
import { axe } from "../../../vitest.setup";
import { Tab } from "./Tab";
import { TabList } from "./TabList";
import { TabPanel } from "./TabPanel";
import { Tabs } from "./Tabs";
import type { TabsColor, TabsOrientation, TabsProps, TabsSize, TabsVariant } from "./types";
import { VALID_COLORS, VALID_ORIENTATIONS, VALID_SIZES, VALID_VARIANTS } from "./types";

// Tests whose title is a full sentence ("The tabs have…") verify the @unit scenario of
// tabs.feature with that name: keep both in sync (`pnpm lint:spec`).

const LABELS = { summary: "Summary", details: "Details", reviews: "Reviews" };

type Key = keyof typeof LABELS;

const KEYS = Object.keys(LABELS) as Key[];

interface ProductTabsProps extends Partial<TabsProps> {
  disabledKeys?: Key[];
}

/** Three tabs, "Summary", "Details" and "Reviews", with a text in each panel. */
function ProductTabs({ disabledKeys = [], ...props }: ProductTabsProps) {
  return (
    <Tabs {...props}>
      <TabList aria-label="Product">
        {KEYS.map((key) => (
          <Tab key={key} tabKey={key} isDisabled={disabledKeys.includes(key)}>
            {LABELS[key]}
          </Tab>
        ))}
      </TabList>
      {KEYS.map((key) => (
        <TabPanel key={key} tabKey={key}>
          About the {key}
        </TabPanel>
      ))}
    </Tabs>
  );
}

const tab = (name: string) => screen.getByRole("tab", { name });
const allPanels = () => screen.getAllByRole("tabpanel", { hidden: true });

/** Labels of the selected tabs, and names of the panels that are not hidden. */
function shown() {
  const selected = screen.queryAllByRole("tab", { selected: true });
  const panels = allPanels().filter((panel) => !panel.hidden);
  return {
    tabs: selected.map((element) => element.textContent),
    panels: panels.map((panel) => panel.textContent),
  };
}

const SUMMARY_SHOWN = { tabs: ["Summary"], panels: ["About the summary"] };
const DETAILS_SHOWN = { tabs: ["Details"], panels: ["About the details"] };
const NOTHING_SHOWN = { tabs: [], panels: [] };

describe("Tabs", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  // ─── Selection ───────────────────────────────────────────────────────────

  describe("selection", () => {
    it("starts on defaultSelectedKey and shows only its panel", () => {
      render(<ProductTabs defaultSelectedKey="details" />);
      expect(shown()).toEqual(DETAILS_SHOWN);
      expect(allPanels()).toHaveLength(3);
    });

    it("moves to the tab that is clicked, and notifies its key once", async () => {
      const user = userEvent.setup();
      const handleChange = vi.fn();
      render(<ProductTabs defaultSelectedKey="summary" onSelectionChange={handleChange} />);
      await user.click(tab("Details"));
      expect(shown()).toEqual(DETAILS_SHOWN);
      expect(handleChange.mock.calls).toEqual([["details"]]);
    });

    it("does not notify a click on the selected tab", async () => {
      const user = userEvent.setup();
      const handleChange = vi.fn();
      render(<ProductTabs defaultSelectedKey="summary" onSelectionChange={handleChange} />);
      await user.click(tab("Summary"));
      expect(shown()).toEqual(SUMMARY_SHOWN);
      expect(handleChange).not.toHaveBeenCalled();
    });

    it("only changes with selectedKey when it is controlled", async () => {
      const user = userEvent.setup();
      const handleChange = vi.fn();
      const { rerender } = render(
        <ProductTabs selectedKey="summary" onSelectionChange={handleChange} />
      );
      await user.click(tab("Details"));
      expect(shown()).toEqual(SUMMARY_SHOWN);
      expect(handleChange.mock.calls).toEqual([["details"]]);

      rerender(<ProductTabs selectedKey="details" onSelectionChange={handleChange} />);
      expect(shown()).toEqual(DETAILS_SHOWN);
      expect(handleChange).toHaveBeenCalledTimes(1);
    });

    it.each(["selectedKey", "defaultSelectedKey"])("is empty with an unknown %s", (prop) => {
      render(<ProductTabs {...{ [prop]: "pricing" }} />);
      expect(shown()).toEqual(NOTHING_SHOWN);
    });

    it("keeps the state of the panels that it hides", async () => {
      const user = userEvent.setup();
      render(
        <Tabs defaultSelectedKey="form">
          <TabList aria-label="Product">
            <Tab tabKey="form">Form</Tab>
            <Tab tabKey="help">Help</Tab>
          </TabList>
          <TabPanel tabKey="form">
            <input aria-label="Name" />
          </TabPanel>
          <TabPanel tabKey="help">Help</TabPanel>
        </Tabs>
      );
      await user.type(screen.getByLabelText("Name"), "Ada");
      await user.click(tab("Help"));
      await user.click(tab("Form"));
      expect(screen.getByLabelText("Name")).toHaveValue("Ada");
    });
  });

  // ─── Disabled tab ────────────────────────────────────────────────────────

  describe("disabled tab", () => {
    function renderWithReviewsDisabled() {
      const handleChange = vi.fn();
      render(
        <ProductTabs
          defaultSelectedKey="summary"
          disabledKeys={["reviews"]}
          onSelectionChange={handleChange}
        />
      );
      return { user: userEvent.setup(), handleChange };
    }

    it("is the only one exposed as disabled", () => {
      renderWithReviewsDisabled();
      expect(tab("Reviews")).toHaveAttribute("aria-disabled", "true");
      expect(tab("Summary")).not.toHaveAttribute("aria-disabled");
      expect(tab("Details")).not.toHaveAttribute("aria-disabled");
    });

    it("A disabled tab ignores Enter and Space", async () => {
      const { user, handleChange } = renderWithReviewsDisabled();
      // By code: the user cannot move the focus to a disabled tab
      tab("Reviews").focus();
      await user.keyboard("{Enter}");
      await user.keyboard(" ");
      expect(tab("Reviews")).toHaveFocus();
      expect(shown()).toEqual(SUMMARY_SHOWN);
      expect(handleChange).not.toHaveBeenCalled();
    });

    it("ignores a click, which leaves the focus where it was", async () => {
      const { user, handleChange } = renderWithReviewsDisabled();
      await user.click(tab("Summary"));
      await user.click(tab("Reviews"));
      expect(tab("Summary")).toHaveFocus();
      expect(shown()).toEqual(SUMMARY_SHOWN);
      expect(handleChange).not.toHaveBeenCalled();
    });

    it("can be selected by code", () => {
      render(<ProductTabs selectedKey="details" disabledKeys={["details"]} />);
      expect(shown()).toEqual(DETAILS_SHOWN);
    });
  });

  // ─── Initial selection ───────────────────────────────────────────────────

  describe("initial selection", () => {
    it("is the first available tab without a key", () => {
      render(<ProductTabs disabledKeys={["summary"]} />);
      expect(shown()).toEqual(DETAILS_SHOWN);
    });

    it("is not notified, not even in StrictMode", () => {
      const handleChange = vi.fn();
      render(
        <StrictMode>
          <ProductTabs onSelectionChange={handleChange} />
        </StrictMode>
      );
      expect(shown()).toEqual(SUMMARY_SHOWN);
      expect(handleChange).not.toHaveBeenCalled();
    });

    it("waits for a tab to be available", () => {
      const { rerender } = render(<ProductTabs disabledKeys={KEYS} />);
      expect(shown()).toEqual(NOTHING_SHOWN);
      rerender(<ProductTabs disabledKeys={["summary"]} />);
      expect(shown()).toEqual(DETAILS_SHOWN);
      // And it is only the initial one: another tab that becomes available does not take it
      rerender(<ProductTabs />);
      expect(shown()).toEqual(DETAILS_SHOWN);
    });
  });

  // ─── Tab stop ────────────────────────────────────────────────────────────

  describe("tab stop", () => {
    /** Labels of the tabs that the Tab key reaches. */
    const tabStops = () =>
      screen
        .getAllByRole("tab")
        .filter((element) => element.tabIndex === 0)
        .map((element) => element.textContent);

    it("is the selected tab, and follows the selection", async () => {
      const user = userEvent.setup();
      render(<ProductTabs />);
      expect(tabStops()).toEqual(["Summary"]);
      await user.click(tab("Details"));
      expect(tabStops()).toEqual(["Details"]);
    });

    it("is the first available tab when the selected one is disabled", () => {
      render(<ProductTabs defaultSelectedKey="summary" disabledKeys={["summary"]} />);
      expect(tabStops()).toEqual(["Details"]);
      expect(shown()).toEqual(SUMMARY_SHOWN);
    });

    it("is the first available tab when none is selected", () => {
      render(<ProductTabs selectedKey="pricing" disabledKeys={["summary"]} />);
      expect(tabStops()).toEqual(["Details"]);
      expect(shown()).toEqual(NOTHING_SHOWN);
    });

    it("does not exist when no tab is available", () => {
      render(<ProductTabs defaultSelectedKey="summary" disabledKeys={KEYS} />);
      expect(tabStops()).toEqual([]);
    });

    it("does not select the tab that gets the focus", async () => {
      const user = userEvent.setup();
      const handleChange = vi.fn();
      render(
        <ProductTabs
          defaultSelectedKey="summary"
          disabledKeys={["summary"]}
          onSelectionChange={handleChange}
        />
      );
      await user.tab();
      expect(tab("Details")).toHaveFocus();
      expect(shown()).toEqual(SUMMARY_SHOWN);
      expect(handleChange).not.toHaveBeenCalled();
    });

    /** The tabs of a shop. "Offers" comes in a component that changes by itself. */
    function ShopTabs({ offers, selectedKey }: { offers: ReactNode; selectedKey?: string }) {
      return (
        <Tabs selectedKey={selectedKey}>
          <TabList aria-label="Shop">
            {offers}
            <Tab tabKey="products">Products</Tab>
          </TabList>
          <TabPanel tabKey="offers">The offers</TabPanel>
          <TabPanel tabKey="products">The products</TabPanel>
        </Tabs>
      );
    }

    type OffersState = "available" | "disabled" | "gone";

    /** Renders the shop, and returns how to change the "Offers" tab without rendering the rest. */
    function renderShop(initialState: OffersState, selectedKey?: string) {
      let setState: (state: OffersState) => void = () => {};
      function Offers() {
        const [state, setOwnState] = useState(initialState);
        setState = setOwnState;
        if (state === "gone") return null;
        return (
          <Tab tabKey="offers" isDisabled={state === "disabled"}>
            Offers
          </Tab>
        );
      }
      render(<ShopTabs offers={<Offers />} selectedKey={selectedKey} />);
      return { change: (state: OffersState) => act(() => setState(state)) };
    }

    it("can be a tab that comes in a component of the consumer", () => {
      renderShop("available");
      expect(tabStops()).toEqual(["Offers"]);
      expect(shown()).toEqual({ tabs: ["Offers"], panels: ["The offers"] });
    });

    it("moves when the selected tab is disabled by its own state, and comes back", () => {
      const { change } = renderShop("available");
      change("disabled");
      expect(tabStops()).toEqual(["Products"]);
      expect(shown().tabs).toEqual(["Offers"]);
      change("available");
      expect(tabStops()).toEqual(["Offers"]);
    });

    it("moves when the selected tab disappears, which leaves no selection", () => {
      const { change } = renderShop("available");
      change("gone");
      expect(tabStops()).toEqual(["Products"]);
      expect(shown().tabs).toEqual([]);
    });

    it("is the first tab also when it appears later", () => {
      const { change } = renderShop("gone", "unknown");
      expect(tabStops()).toEqual(["Products"]);
      change("available");
      expect(tabStops()).toEqual(["Offers"]);
    });
  });

  // ─── Keyboard ────────────────────────────────────────────────────────────

  describe("keyboard", () => {
    /** Presses each key, and returns the labels of the tabs that get the focus. */
    async function focusedAfter(keys: string[]) {
      const user = userEvent.setup();
      const focused: (string | null)[] = [];
      for (const key of keys) {
        await user.keyboard(`{${key}}`);
        focused.push(document.activeElement?.textContent ?? null);
      }
      return focused;
    }

    /** The browser still does what the key does by default, such as scrolling the page. */
    const keepsDefaultEffect = (element: HTMLElement, init: KeyboardEventInit) =>
      fireEvent.keyDown(element, init);

    it.each([
      ["horizontal", "ArrowRight", "ArrowLeft"],
      ["vertical", "ArrowDown", "ArrowUp"],
    ] as const)("the arrows of %s tabs go round them", async (orientation, next, previous) => {
      render(<ProductTabs orientation={orientation} />);
      tab("Summary").focus();
      expect(await focusedAfter([next, next, next])).toEqual(["Details", "Reviews", "Summary"]);
      expect(await focusedAfter([previous, previous])).toEqual(["Reviews", "Details"]);
      expect(shown()).toEqual(DETAILS_SHOWN);
    });

    it("selects the tab that it moves to, and notifies its key once", async () => {
      const handleChange = vi.fn();
      render(<ProductTabs onSelectionChange={handleChange} />);
      tab("Summary").focus();
      await focusedAfter(["ArrowRight"]);
      expect(shown()).toEqual(DETAILS_SHOWN);
      expect(handleChange.mock.calls).toEqual([["details"]]);
    });

    it("skips the disabled tabs", async () => {
      render(<ProductTabs disabledKeys={["details"]} />);
      tab("Summary").focus();
      expect(await focusedAfter(["ArrowRight", "ArrowLeft"])).toEqual(["Reviews", "Summary"]);
    });

    it.each(VALID_ORIENTATIONS)("End and Home go to the ends of %s tabs", async (orientation) => {
      render(<ProductTabs orientation={orientation} disabledKeys={["reviews"]} />);
      tab("Summary").focus();
      expect(await focusedAfter(["End", "Home"])).toEqual(["Details", "Summary"]);
    });

    it("moves to the next tab from one that is disabled while it has the focus", async () => {
      const { rerender } = render(<ProductTabs defaultSelectedKey="details" />);
      tab("Details").focus();
      rerender(<ProductTabs defaultSelectedKey="details" disabledKeys={["details"]} />);
      expect(await focusedAfter(["ArrowRight"])).toEqual(["Reviews"]);
      tab("Details").focus();
      expect(await focusedAfter(["ArrowLeft"])).toEqual(["Summary"]);
    });

    it("moves the focus without selecting when selectedKey does not change", async () => {
      const handleChange = vi.fn();
      render(<ProductTabs selectedKey="summary" onSelectionChange={handleChange} />);
      tab("Summary").focus();
      expect(await focusedAfter(["ArrowRight"])).toEqual(["Details"]);
      expect(shown()).toEqual(SUMMARY_SHOWN);
      expect(handleChange.mock.calls).toEqual([["details"]]);
    });

    it("asks the browser to show the focus, which WebKit does not after a click", async () => {
      render(<ProductTabs />);
      tab("Summary").focus();
      const focus = vi.spyOn(tab("Details"), "focus");
      await focusedAfter(["ArrowRight"]);
      expect(focus).toHaveBeenCalledWith({ focusVisible: true });
    });

    it.each(["ArrowRight", "ArrowLeft", "Home", "End"])("%s does not scroll the page", (key) => {
      render(<ProductTabs />);
      expect(keepsDefaultEffect(tab("Summary"), { key })).toBe(false);
    });

    it.each(["ctrlKey", "altKey", "shiftKey", "metaKey"])("leaves the keys with %s", (modifier) => {
      render(<ProductTabs />);
      tab("Summary").focus();
      for (const key of ["ArrowRight", "ArrowLeft", "Home", "End"]) {
        expect(keepsDefaultEffect(tab("Summary"), { key, [modifier]: true })).toBe(true);
      }
      expect(tab("Summary")).toHaveFocus();
      expect(shown()).toEqual(SUMMARY_SHOWN);
    });

    it.each([
      ["horizontal", ["ArrowDown", "ArrowUp", "a", "Tab", "Escape"]],
      ["vertical", ["ArrowRight", "ArrowLeft", "a", "Tab", "Escape"]],
    ] as const)("leaves the other keys on %s tabs", (orientation, keys) => {
      render(<ProductTabs orientation={orientation} />);
      tab("Summary").focus();
      for (const key of keys) {
        expect(keepsDefaultEffect(tab("Summary"), { key })).toBe(true);
      }
      expect(tab("Summary")).toHaveFocus();
      expect(shown()).toEqual(SUMMARY_SHOWN);
    });

    it("does nothing when no tab is available", () => {
      const handleChange = vi.fn();
      render(
        <ProductTabs
          defaultSelectedKey="summary"
          disabledKeys={KEYS}
          onSelectionChange={handleChange}
        />
      );
      tab("Summary").focus();
      for (const key of ["ArrowRight", "ArrowLeft", "Home", "End"]) {
        expect(keepsDefaultEffect(tab("Summary"), { key })).toBe(true);
      }
      expect(tab("Summary")).toHaveFocus();
      expect(shown()).toEqual(SUMMARY_SHOWN);
      expect(handleChange).not.toHaveBeenCalled();
    });
  });

  // ─── Panel ───────────────────────────────────────────────────────────────

  describe("panel", () => {
    const panel = () => screen.getByRole("tabpanel");

    function renderPanel(content: ReactNode) {
      return render(
        <Tabs>
          <TabList aria-label="Product">
            <Tab tabKey="content">Content</Tab>
            <Tab tabKey="help">Help</Tab>
          </TabList>
          <TabPanel tabKey="content">{content}</TabPanel>
          <TabPanel tabKey="help">Help</TabPanel>
        </Tabs>
      );
    }

    // The rest of the cases are in hasTabbableContent.test.ts
    it.each<[string, ReactNode]>([
      ["only text", "Text"],
      ["a disabled control", <button key="disabled" disabled>Save</button>],
      ["a control that is not shown", <button key="hidden" style={{ display: "none" }}>Save</button>],
      ["a control out of the tab order", <button key="negative" tabIndex={-1}>Save</button>],
    ])("is a tab stop with %s", (_content, content) => {
      renderPanel(content);
      expect(panel()).toHaveAttribute("tabindex", "0");
    });

    it("leaves the tab stop to the first field of its content", async () => {
      const user = userEvent.setup();
      renderPanel(<input aria-label="Name" />);
      expect(panel()).toHaveAttribute("tabindex", "-1");
      await user.tab();
      await user.tab();
      expect(screen.getByLabelText("Name")).toHaveFocus();
    });

    it("leaves the tab stop to another Tabs in its content", () => {
      renderPanel(<ProductTabs testId="inner" />);
      const [outerPanel] = screen.getAllByTestId("ui-tabs-panel");
      expect(outerPanel).toContainElement(screen.getByTestId("inner"));
      expect(outerPanel).toHaveAttribute("tabindex", "-1");
    });
    /** A panel whose content changes by itself. Returns how to change it. */
    function renderChangingPanel(initialContent: ReactNode) {
      let setContent: (content: ReactNode) => void = () => {};
      function Content() {
        const [content, setOwnContent] = useState(initialContent);
        setContent = setOwnContent;
        return <>{content}</>;
      }
      const { unmount } = renderPanel(<Content />);
      return { unmount, change: (content: ReactNode) => act(() => setContent(content)) };
    }

    it("stops being a tab stop when a field arrives, without losing the focus", async () => {
      const { change } = renderChangingPanel("Loading");
      panel().focus();
      change(<input />);
      await waitFor(() => expect(panel()).toHaveAttribute("tabindex", "-1"));
      expect(panel()).toHaveFocus();
    });

    it("is a tab stop again when its field is disabled", async () => {
      const { change } = renderChangingPanel(<input />);
      expect(panel()).toHaveAttribute("tabindex", "-1");
      change(<input disabled />);
      await waitFor(() => expect(panel()).toHaveAttribute("tabindex", "0"));
    });

    it("is up to date when it is shown again", async () => {
      const user = userEvent.setup();
      const { change } = renderChangingPanel("Loading");
      await user.click(tab("Help"));
      change(<input />);
      await user.click(tab("Content"));
      expect(panel()).toHaveAttribute("tabindex", "-1");
    });

    it("is only observed while it is visible", async () => {
      const user = userEvent.setup();
      const observed = new Map<MutationObserver, Node>();
      const { observe, disconnect } = MutationObserver.prototype;
      vi.spyOn(MutationObserver.prototype, "observe").mockImplementation(function (
        this: MutationObserver,
        target,
        options
      ) {
        if (target instanceof HTMLElement && target.role === "tabpanel") observed.set(this, target);
        observe.call(this, target, options);
      });
      vi.spyOn(MutationObserver.prototype, "disconnect").mockImplementation(function (
        this: MutationObserver
      ) {
        observed.delete(this);
        disconnect.call(this);
      });

      const { unmount } = renderChangingPanel("Text");
      expect([...observed.values()]).toEqual([panel()]);
      await user.click(tab("Help"));
      expect([...observed.values()]).toEqual([panel()]);
      expect(panel()).toHaveTextContent("Help");
      unmount();
      expect(observed.size).toBe(0);
    });
  });

  // ─── Nested tabs ─────────────────────────────────────────────────────────

  describe("inside the panel of another Tabs", () => {
    /** The panels go first, so the nested tabs are before the ones of the outer list. */
    function NestedTabs({ isDisabled = false }: { isDisabled?: boolean }) {
      return (
        <Tabs>
          <TabPanel tabKey="product">
            <ProductTabs testId="inner" />
          </TabPanel>
          <TabPanel tabKey="help">Help</TabPanel>
          <TabList aria-label="Outer">
            <Tab tabKey="product" isDisabled={isDisabled}>
              Product
            </Tab>
            <Tab tabKey="help" isDisabled={isDisabled}>
              Help
            </Tab>
          </TabList>
        </Tabs>
      );
    }

    /** Labels of the selected tabs and of the tab stops of a list, visible or not. */
    function stateOf(name: string) {
      const list = screen.getByRole("tablist", { name, hidden: true });
      const tabs = within(list).getAllByRole("tab", { hidden: true });
      const labelsOf = (elements: HTMLElement[]) => elements.map((element) => element.textContent);
      return {
        selected: labelsOf(tabs.filter((element) => element.getAttribute("aria-selected") === "true")),
        tabStops: labelsOf(tabs.filter((element) => element.tabIndex === 0)),
      };
    }

    it("each one starts on its own first tab", () => {
      render(<NestedTabs />);
      expect(stateOf("Outer")).toEqual({ selected: ["Product"], tabStops: ["Product"] });
      expect(stateOf("Product")).toEqual({ selected: ["Summary"], tabStops: ["Summary"] });
    });

    it("the outer one waits for its own tabs, without taking a nested one", () => {
      const { rerender } = render(<NestedTabs isDisabled />);
      expect(stateOf("Outer")).toEqual({ selected: [], tabStops: [] });
      rerender(<NestedTabs />);
      expect(stateOf("Outer")).toEqual({ selected: ["Product"], tabStops: ["Product"] });
    });

    it("the arrows of the nested one do not change the outer one", async () => {
      const user = userEvent.setup();
      render(<NestedTabs />);
      await user.click(tab("Summary"));
      await user.keyboard("{ArrowRight}");
      expect(stateOf("Product").selected).toEqual(["Details"]);
      expect(tab("Details")).toHaveFocus();
      expect(stateOf("Outer").selected).toEqual(["Product"]);
    });
  });

  // ─── Semantics ───────────────────────────────────────────────────────────

  describe("semantics", () => {
    /** Checks the links of every tab with its panel, and returns the ids. */
    function linkedIds() {
      return screen.getAllByRole("tab").map((element, index) => {
        const panel = allPanels()[index];
        expect(element.id).not.toBe("");
        expect(panel.id).not.toBe("");
        expect(element).toHaveAttribute("aria-controls", panel.id);
        expect(panel).toHaveAttribute("aria-labelledby", element.id);
        return [element.id, panel.id];
      });
    }

    it("Each tab is linked to its panel", () => {
      render(<ProductTabs defaultSelectedKey="summary" />);
      const ids = linkedIds().flat();
      expect(ids).toHaveLength(6);
      expect(new Set(ids).size).toBe(6);
    });

    it("links the tabs of two groups with the same keys to their own panels", () => {
      render(
        <>
          <ProductTabs defaultSelectedKey="summary" />
          <ProductTabs defaultSelectedKey="summary" />
        </>
      );
      expect(new Set(linkedIds().flat()).size).toBe(12);
    });

    it("links a key with spaces, which aria-controls would read as several ids", () => {
      render(
        <Tabs defaultSelectedKey="terms of use">
          <TabList aria-label="Legal">
            <Tab tabKey="terms of use">Terms</Tab>
          </TabList>
          <TabPanel tabKey="terms of use">The terms</TabPanel>
        </Tabs>
      );
      const [[, panelId]] = linkedIds();
      expect(panelId).not.toMatch(/\s/);
      expect(shown()).toEqual({ tabs: ["Terms"], panels: ["The terms"] });
    });

    it("The tab list exposes its orientation", () => {
      render(
        <>
          <ProductTabs orientation="vertical" testId="vertical" />
          <ProductTabs testId="default" />
        </>
      );
      const [vertical, byDefault] = screen.getAllByRole("tablist");
      expect(screen.getByTestId("vertical")).toContainElement(vertical);
      expect(vertical).toHaveAttribute("aria-orientation", "vertical");
      expect(byDefault).toHaveAttribute("aria-orientation", "horizontal");
    });

    it("names the tab list with a text or with another element", () => {
      render(
        <>
          <h2 id="title">Manual</h2>
          <Tabs>
            <TabList aria-labelledby="title">{null}</TabList>
          </Tabs>
          <ProductTabs />
        </>
      );
      expect(screen.getByRole("tablist", { name: "Manual" })).toBeInTheDocument();
      expect(screen.getByRole("tablist", { name: "Product" })).toBeInTheDocument();
    });

    it("does not submit the form around it", () => {
      render(<ProductTabs />);
      for (const element of screen.getAllByRole("tab")) {
        expect(element).toHaveAttribute("type", "button");
      }
    });

    it.each(VALID_ORIENTATIONS)("has no axe violations with orientation='%s'", async (orientation) => {
      const { container } = render(
        <ProductTabs
          orientation={orientation}
          defaultSelectedKey="summary"
          disabledKeys={["reviews"]}
        />
      );
      expect(screen.getAllByRole("tab")).toHaveLength(3);
      expect((await axe(container)).violations).toEqual([]);
    });
  });

  // ─── Options ─────────────────────────────────────────────────────────────

  describe("options", () => {
    const root = () => screen.getByTestId("ui-tabs");
    const list = () => screen.getByRole("tablist");

    it.each(VALID_VARIANTS)("applies the classes of variant='%s'", (variant) => {
      render(<ProductTabs variant={variant} />);
      expect(list()).toHaveClass("ui-tabs__list", `ui-tabs__list--${variant}`);
      expect(tab("Summary")).toHaveClass("ui-tabs__tab", `ui-tabs__tab--${variant}`);
    });

    it.each(VALID_SIZES)("applies the class of size='%s'", (size) => {
      render(<ProductTabs size={size} />);
      expect(tab("Summary")).toHaveClass(`ui-tabs__tab--${size}`);
    });

    it.each(VALID_COLORS)("applies the class of color='%s'", (color) => {
      render(<ProductTabs color={color} />);
      expect(tab("Summary")).toHaveClass(`ui-tabs__tab--${color}`);
    });

    it.each(VALID_ORIENTATIONS)("applies the classes of orientation='%s'", (orientation) => {
      render(<ProductTabs orientation={orientation} />);
      expect(root()).toHaveClass("ui-tabs", `ui-tabs--${orientation}`);
      expect(list()).toHaveClass(`ui-tabs__list--${orientation}`);
      expect(tab("Summary")).toHaveClass(`ui-tabs__tab--${orientation}`);
      expect(allPanels()[0]).toHaveClass("ui-tabs__panel", `ui-tabs__panel--${orientation}`);
    });

    it("marks only the selected tab and the disabled one", () => {
      render(<ProductTabs defaultSelectedKey="summary" disabledKeys={["reviews"]} />);
      const tabsWith = (modifier: string) =>
        screen
          .getAllByRole("tab")
          .filter((element) => element.classList.contains(`ui-tabs__tab--${modifier}`))
          .map((element) => element.textContent);
      expect(tabsWith("selected")).toEqual(["Summary"]);
      expect(tabsWith("disabled")).toEqual(["Reviews"]);
    });

    /** Modifiers of the element, out of the given ones. */
    const modifiersOf = (element: HTMLElement, modifiers: string[]) =>
      modifiers.filter((modifier) =>
        Array.from(element.classList).some((name) => name.endsWith(`--${modifier}`))
      );

    it("Tabs without a variant are shown as underlined", () => {
      render(<ProductTabs />);
      expect(modifiersOf(list(), VALID_VARIANTS)).toEqual(["underlined"]);
      expect(modifiersOf(tab("Summary"), VALID_VARIANTS)).toEqual(["underlined"]);
    });

    it("Tabs without a size are shown as medium", () => {
      render(<ProductTabs />);
      expect(modifiersOf(tab("Summary"), VALID_SIZES)).toEqual(["md"]);
    });

    it("Tabs without a color are shown as primary", () => {
      render(<ProductTabs />);
      expect(modifiersOf(tab("Summary"), VALID_COLORS)).toEqual(["primary"]);
    });

    describe("when they are not valid", () => {
      const invalid = {
        variant: "pills" as unknown as TabsVariant,
        size: "xl" as unknown as TabsSize,
        color: "info" as unknown as TabsColor,
        orientation: "diagonal" as unknown as TabsOrientation,
      };
      let warn: ReturnType<typeof vi.spyOn>;

      beforeEach(() => {
        warn = vi.spyOn(console, "warn").mockImplementation(() => {});
      });

      function expectDefaults() {
        expect(modifiersOf(root(), ["diagonal", ...VALID_ORIENTATIONS])).toEqual(["horizontal"]);
        expect(list()).toHaveAttribute("aria-orientation", "horizontal");
        expect(modifiersOf(list(), ["pills", ...VALID_VARIANTS])).toEqual(["underlined"]);
        expect(modifiersOf(tab("Summary"), ["xl", ...VALID_SIZES])).toEqual(["md"]);
        expect(modifiersOf(tab("Summary"), ["info", ...VALID_COLORS])).toEqual(["primary"]);
      }

      it("falls back to the default values, and warns", () => {
        render(<ProductTabs {...invalid} />);
        expectDefaults();
        expect(warn).toHaveBeenCalledWith('Invalid Tabs variant: "pills". Using "underlined".');
        expect(warn).toHaveBeenCalledWith('Invalid Tabs size: "xl". Using "md".');
        expect(warn).toHaveBeenCalledWith('Invalid Tabs color: "info". Using "primary".');
        expect(warn).toHaveBeenCalledWith(
          'Invalid Tabs orientation: "diagonal". Using "horizontal".'
        );
      });

      it("does not warn in production", () => {
        vi.stubEnv("NODE_ENV", "production");
        render(<ProductTabs {...invalid} />);
        expectDefaults();
        expect(warn).not.toHaveBeenCalled();
      });
    });
  });

  // ─── DOM and testing ─────────────────────────────────────────────────────

  describe("elements", () => {
    interface ElementsOptions {
      testId?: string;
      tabTestId?: string;
      panelTestId?: string;
    }

    /** One tab and its panel, with the classes and the identifiers of the consumer. */
    function renderOneTab({ testId, tabTestId, panelTestId }: ElementsOptions = {}) {
      render(
        <Tabs defaultSelectedKey="summary" testId={testId} className="my-root">
          <TabList aria-label="Product" className="my-list">
            <Tab tabKey="summary" testId={tabTestId} className="my-tab">
              Summary
            </Tab>
          </TabList>
          <TabPanel tabKey="summary" testId={panelTestId} className="my-panel">
            The summary
          </TabPanel>
        </Tabs>
      );
    }

    it("The tabs have default identifiers", () => {
      renderOneTab();
      expect(screen.getByTestId("ui-tabs")).toContainElement(screen.getByRole("tablist"));
      expect(screen.getByTestId("ui-tabs-list")).toBe(screen.getByRole("tablist"));
      expect(screen.getByTestId("ui-tabs-tab")).toBe(tab("Summary"));
      expect(screen.getByTestId("ui-tabs-panel")).toBe(screen.getByRole("tabpanel"));
    });

    it("The tabs use the identifier given by their consumer", () => {
      renderOneTab({ testId: "product-info" });
      expect(screen.getByTestId("product-info")).toContainElement(screen.getByRole("tablist"));
      expect(screen.getByTestId("product-info-list")).toBe(screen.getByRole("tablist"));
      expect(screen.getByTestId("product-info-tab")).toBe(tab("Summary"));
      expect(screen.getByTestId("product-info-panel")).toBe(screen.getByRole("tabpanel"));
      expect(screen.queryByTestId("ui-tabs")).not.toBeInTheDocument();
    });

    it("A tab and its panel use their own identifiers", () => {
      renderOneTab({ tabTestId: "product-reviews-open", panelTestId: "product-reviews-content" });
      expect(screen.getByTestId("product-reviews-open")).toBe(tab("Summary"));
      expect(screen.getByTestId("product-reviews-content")).toBe(screen.getByRole("tabpanel"));
      expect(screen.queryByTestId("ui-tabs-tab")).not.toBeInTheDocument();
      expect(screen.queryByTestId("ui-tabs-panel")).not.toBeInTheDocument();
    });

    it("add the classes of the consumer to their own", () => {
      renderOneTab();
      expect(screen.getByTestId("ui-tabs")).toHaveClass("ui-tabs", "my-root");
      expect(screen.getByRole("tablist")).toHaveClass("ui-tabs__list", "my-list");
      expect(tab("Summary")).toHaveClass("ui-tabs__tab", "my-tab");
      expect(screen.getByRole("tabpanel")).toHaveClass("ui-tabs__panel", "my-panel");
    });

    it.each<[string, ReactElement]>([
      ["TabList", <TabList key="list">{null}</TabList>],
      ["Tab", <Tab key="tab" tabKey="summary">Summary</Tab>],
      ["TabPanel", <TabPanel key="panel" tabKey="summary">The summary</TabPanel>],
    ])("%s cannot be used outside a Tabs", (_name, part) => {
      vi.spyOn(console, "error").mockImplementation(() => {}); // React logs the error too
      expect(() => render(part)).toThrow("must be used within <Tabs>");
    });
  });
});
