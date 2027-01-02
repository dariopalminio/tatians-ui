// @vitest-environment node
// Rendered as on a server, without a DOM: React warns there about the layout effects.
import { afterEach, describe, expect, it, vi } from "vitest";
import { renderToString } from "react-dom/server";
import { Tab } from "./Tab";
import { TabList } from "./TabList";
import { TabPanel } from "./TabPanel";
import { Tabs } from "./Tabs";

function renderOnServer(defaultSelectedKey?: string) {
  return renderToString(
    <Tabs defaultSelectedKey={defaultSelectedKey}>
      <TabList aria-label="Product">
        <Tab tabKey="summary">Summary</Tab>
        <Tab tabKey="details">Details</Tab>
      </TabList>
      <TabPanel tabKey="summary">The summary</TabPanel>
      <TabPanel tabKey="details">The details</TabPanel>
    </Tabs>
  );
}

/** Opening tag of the element that has the given text. */
function tagOf(text: string, html: string): string {
  return html.match(new RegExp(`<[^<>]*>(?=${text}<)`))?.[0] ?? "";
}

describe("Tabs on the server", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("has no DOM", () => {
    expect(typeof window).toBe("undefined");
  });

  it("gives the selected tab, its panel and its tab stop with defaultSelectedKey", () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    const html = renderOnServer("details");
    expect(tagOf("Details", html)).toMatch(/aria-selected="true".* tabindex="0"/);
    expect(tagOf("Summary", html)).toMatch(/aria-selected="false".* tabindex="-1"/);
    expect(tagOf("The details", html)).toMatch(/role="tabpanel"/);
    expect(tagOf("The details", html)).not.toMatch(/ hidden/);
    expect(tagOf("The summary", html)).toMatch(/ hidden=""/);
    expect(error).not.toHaveBeenCalled();
  });

  it("leaves the selection for the browser without defaultSelectedKey", () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    const html = renderOnServer();
    expect(html).not.toContain('aria-selected="true"');
    expect(html.match(/ hidden=""/g)).toHaveLength(2);
    expect(error).not.toHaveBeenCalled();
  });
});
