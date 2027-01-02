/**
 * Checks the built package as its consumers get it. Needs `pnpm build` first.
 * Run it with `pnpm test:build`; `pnpm test` does not include it.
 */
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve } from "node:path";
import { createElement, type FunctionComponent, type PropsWithChildren } from "react";
import { renderToString } from "react-dom/server";
import ts from "typescript";
import { describe, it, expect } from "vitest";

const PACKAGE_NAME = "@tatians-react-ui-lib/ui";
const DIST = resolve(__dirname, "../../dist");

const requirePackage = createRequire(import.meta.url);
const firstLineOf = (file: string) => readFileSync(resolve(DIST, file), "utf8").split(/\r?\n/, 1)[0];

/** Names exported by a declaration file of the package. */
function typesExportedBy(file: string): string[] {
  const exported = readFileSync(resolve(DIST, file), "utf8").match(/export \{([^}]*)\}/)?.[1] ?? "";
  return exported.split(",").map((name) => name.replace(/\btype\b/, "").trim());
}

type PackageExports = {
  Toast: FunctionComponent<{ title: string }>;
  Badge: FunctionComponent<{ content: number }>;
  Dropdown: FunctionComponent<PropsWithChildren> & {
    Trigger: FunctionComponent<PropsWithChildren>;
    Menu: FunctionComponent<PropsWithChildren>;
    Item: FunctionComponent<PropsWithChildren>;
  };
  Tabs: FunctionComponent<PropsWithChildren<{ defaultSelectedKey: string }>>;
  TabList: FunctionComponent<PropsWithChildren>;
  Tab: FunctionComponent<PropsWithChildren<{ tabKey: string }>>;
  TabPanel: FunctionComponent<PropsWithChildren<{ tabKey: string }>>;
};

// @build scenario of toast.feature: keep the name in sync (`pnpm lint:spec`).
describe("The published package offers the toast as a client component", () => {
  it.each<[string, () => Promise<PackageExports>]>([
    ["import", () => import(/* @vite-ignore */ PACKAGE_NAME)],
    ["require", async () => requirePackage(PACKAGE_NAME)],
  ])("renders the Toast obtained with %s", async (_format, load) => {
    const { Toast } = await load();
    expect(renderToString(createElement(Toast, { title: "Saved" }))).toContain("Saved");
  });

  it.each(["index.js", "index.cjs"])("%s starts with the client directive", (file) => {
    expect(firstLineOf(file)).toBe('"use client";');
  });

  it.each(["index.d.ts", "index.d.cts"])("%s exports the Toast and its types", (file) => {
    expect(typesExportedBy(file)).toEqual(expect.arrayContaining(["Toast", "ToastProps", "ToastVariant"]));
  });
});

// @build scenarios of badge.feature: keep the names in sync (`pnpm lint:spec`).
describe("The published package offers the badge as a client component", () => {
  it.each<[string, () => Promise<PackageExports>]>([
    ["import", () => import(/* @vite-ignore */ PACKAGE_NAME)],
    ["require", async () => requirePackage(PACKAGE_NAME)],
  ])("renders the content of the Badge obtained with %s", async (_format, load) => {
    const { Badge } = await load();
    expect(renderToString(createElement(Badge, { content: 7 }))).toContain(">7<");
  });

  it.each(["index.js", "index.cjs"])("%s starts with the client directive", (file) => {
    expect(firstLineOf(file)).toBe('"use client";');
  });

  it.each(["index.d.ts", "index.d.cts"])("%s exports the Badge and its types", (file) => {
    expect(typesExportedBy(file)).toEqual(
      expect.arrayContaining([
        "Badge",
        "BadgeProps",
        "BadgeColor",
        "BadgeVariant",
        "BadgePlacement",
        "BadgeShape",
      ])
    );
  });
});

// @build scenarios of dropdown.feature: keep the names in sync (`pnpm lint:spec`).
describe("The published package offers the dropdown as a client component", () => {
  it.each<[string, () => Promise<PackageExports>]>([
    ["import", () => import(/* @vite-ignore */ PACKAGE_NAME)],
    ["require", async () => requirePackage(PACKAGE_NAME)],
  ])("renders the closed Dropdown obtained with %s, with its parts", async (_format, load) => {
    const { Dropdown } = await load();
    const html = renderToString(
      createElement(
        Dropdown,
        null,
        createElement(Dropdown.Trigger, null, createElement("button", null, "Actions")),
        createElement(Dropdown.Menu, null, createElement(Dropdown.Item, null, "Edit"))
      )
    );
    expect(html).toMatch(/<button[^>]* aria-expanded="false"[^>]*>Actions<\/button>/);
    expect(html).not.toContain("Edit");
  });

  it.each(["index.js", "index.cjs"])("%s starts with the client directive", (file) => {
    expect(firstLineOf(file)).toBe('"use client";');
  });

  it.each(["index.d.ts", "index.d.cts"])("%s exports the Dropdown and its types", (file) => {
    expect(typesExportedBy(file)).toEqual(
      expect.arrayContaining([
        "Dropdown",
        "DropdownProps",
        "DropdownTriggerProps",
        "DropdownMenuProps",
        "DropdownItemProps",
        "DropdownPlacement",
        "DropdownItemColor",
      ])
    );
  });
});

// @build scenarios of tabs.feature: keep the names in sync (`pnpm lint:spec`).
describe("The published package offers the tabs as a client component", () => {
  it.each<[string, () => Promise<PackageExports>]>([
    ["import", () => import(/* @vite-ignore */ PACKAGE_NAME)],
    ["require", async () => requirePackage(PACKAGE_NAME)],
  ])("renders the Tabs obtained with %s, with its tabs and its panels", async (_format, load) => {
    const { Tabs, TabList, Tab, TabPanel } = await load();
    const html = renderToString(
      createElement(
        Tabs,
        { defaultSelectedKey: "reviews" },
        createElement(
          TabList,
          null,
          createElement(Tab, { tabKey: "summary" }, "Summary"),
          createElement(Tab, { tabKey: "reviews" }, "Reviews")
        ),
        createElement(TabPanel, { tabKey: "summary" }, "The summary"),
        createElement(TabPanel, { tabKey: "reviews" }, "The reviews")
      )
    );
    expect(html).toMatch(/<button[^>]* aria-selected="false"[^>]*>Summary<\/button>/);
    expect(html).toMatch(/<button[^>]* aria-selected="true"[^>]*>Reviews<\/button>/);
    expect(html).toMatch(/<div[^>]* hidden=""[^>]*>The summary<\/div>/);
    expect(html).toMatch(/<div(?![^>]* hidden)[^>]* role="tabpanel"[^>]*>The reviews<\/div>/);
  });

  it.each(["index.js", "index.cjs"])("%s starts with the client directive", (file) => {
    expect(firstLineOf(file)).toBe('"use client";');
  });

  it.each(["index.d.ts", "index.d.cts"])("%s exports the Tabs, its parts and its types", (file) => {
    expect(typesExportedBy(file)).toEqual(
      expect.arrayContaining([
        "Tabs",
        "TabList",
        "Tab",
        "TabPanel",
        "TabsProps",
        "TabListProps",
        "TabProps",
        "TabPanelProps",
        "TabsVariant",
        "TabsSize",
        "TabsColor",
        "TabsOrientation",
      ])
    );
  });
});

/** Compiling loads the types of React and of the whole package. */
const COMPILATION_TIMEOUT = 30_000;

/** Type errors, in strict mode, of a consumer that renders the given JSX with a component of the package. */
function typeErrorsOf(component: string, jsx: string): string[] {
  const consumer = resolve(__dirname, "consumer.tsx");
  const source = `import { ${component} } from "${PACKAGE_NAME}";\nexport const element = ${jsx};\n`;
  const options: ts.CompilerOptions = {
    strict: true,
    noEmit: true,
    skipLibCheck: true,
    jsx: ts.JsxEmit.ReactJSX,
    target: ts.ScriptTarget.ES2020,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    types: [],
  };

  // The consumer only exists in memory; everything else is read from disk.
  const host = ts.createCompilerHost(options);
  const isConsumer = (file: string) => resolve(file) === consumer;
  const { fileExists, readFile, getSourceFile } = host;
  host.fileExists = (file) => isConsumer(file) || fileExists(file);
  host.readFile = (file) => (isConsumer(file) ? source : readFile(file));
  host.getSourceFile = (file, languageVersion, ...rest) =>
    isConsumer(file)
      ? ts.createSourceFile(file, source, languageVersion)
      : getSourceFile(file, languageVersion, ...rest);

  return ts
    .getPreEmitDiagnostics(ts.createProgram([consumer], options, host))
    .map(({ file, start, length, messageText }) => {
      const place = file && start !== undefined ? file.text.slice(start, start + (length ?? 0)) : "";
      return `${place}: ${ts.flattenDiagnosticMessageText(messageText, " ")}`;
    });
}

describe("An invalid badge option does not compile", () => {
  const typeErrorsOfBadge = (props: string) => typeErrorsOf("Badge", `<Badge ${props} />`);

  it(
    "accepts the valid options",
    () => {
      const props = 'content={3} color="danger" variant="flat" placement="top-left" shape="rectangle"';
      expect(typeErrorsOfBadge(props)).toEqual([]);
    },
    COMPILATION_TIMEOUT
  );

  it.each(["color", "variant", "placement", "shape"])(
    "rejects an invalid %s with an error in that prop",
    (prop) => {
      expect(typeErrorsOfBadge(`content={3} ${prop}="invalid"`)).toEqual([
        expect.stringMatching(new RegExp(`^${prop}: Type '"invalid"' is not assignable to type`)),
      ]);
    },
    COMPILATION_TIMEOUT
  );
});

describe("An invalid dropdown option does not compile", () => {
  const typeErrorsOfDropdown = ({ rootProps = "", itemProps = "" }) =>
    typeErrorsOf(
      "Dropdown",
      `(
        <Dropdown ${rootProps}>
          <Dropdown.Trigger><button>Actions</button></Dropdown.Trigger>
          <Dropdown.Menu><Dropdown.Item ${itemProps}>Delete</Dropdown.Item></Dropdown.Menu>
        </Dropdown>
      )`
    );

  it(
    "accepts the valid options",
    () => {
      const rootProps = 'placement="top-end" className="actions" testId="row-actions"';
      const itemProps = 'color="danger" startIcon={<svg />} isDisabled onAction={() => {}}';
      expect(typeErrorsOfDropdown({ rootProps, itemProps })).toEqual([]);
    },
    COMPILATION_TIMEOUT
  );

  it.each([
    ["placement", { rootProps: 'placement="invalid"' }],
    ["color", { itemProps: 'color="invalid"' }],
  ])(
    "rejects an invalid %s with an error in that prop",
    (prop, props) => {
      expect(typeErrorsOfDropdown(props)).toEqual([
        expect.stringMatching(new RegExp(`^${prop}: Type '"invalid"' is not assignable to type`)),
      ]);
    },
    COMPILATION_TIMEOUT
  );
});

describe("An invalid tabs option does not compile", () => {
  const typeErrorsOfTabs = (props: string) =>
    typeErrorsOf(
      "Tabs, TabList, Tab, TabPanel",
      `(
        <Tabs ${props}>
          <TabList aria-label="Product">
            <Tab tabKey="summary" testId="product-summary-open">Summary</Tab>
            <Tab tabKey="reviews" isDisabled>Reviews</Tab>
          </TabList>
          <TabPanel tabKey="summary">The summary</TabPanel>
          <TabPanel tabKey="reviews">The reviews</TabPanel>
        </Tabs>
      )`
    );

  it(
    "accepts the valid options",
    () => {
      const props =
        'variant="solid" size="lg" color="danger" orientation="vertical" defaultSelectedKey="summary" onSelectionChange={(key) => key.trim()}';
      expect(typeErrorsOfTabs(props)).toEqual([]);
    },
    COMPILATION_TIMEOUT
  );

  it.each(["variant", "size", "color", "orientation"])(
    "rejects an invalid %s with an error in that prop",
    (prop) => {
      expect(typeErrorsOfTabs(`${prop}="invalid"`)).toEqual([
        expect.stringMatching(new RegExp(`^${prop}: Type '"invalid"' is not assignable to type`)),
      ]);
    },
    COMPILATION_TIMEOUT
  );
});
