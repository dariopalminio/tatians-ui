import { expect, type Page } from "@playwright/test";

export interface VisualCase {
  /** Storybook id: `<title>--<story>` in kebab-case. */
  id: string;
  /** Brings the story to the state to capture, such as an open modal. */
  prepare?: (page: Page) => Promise<void>;
  /** Captures the viewport. For layouts and for content rendered outside the story root. */
  viewport?: boolean;
}

/**
 * Stories with visual regression tests: one per component, the one that shows most of its
 * looks, plus the layouts. Each one is captured in the light and dark themes.
 */
export const VISUAL_CASES: VisualCase[] = [
  { id: "components-alert--colors" },
  { id: "components-badge--variants" },
  { id: "components-button--all-color-variants" },
  { id: "components-buttongroup--mixed-colors" },
  { id: "components-card--with-all-slots" },
  {
    id: "components-checkbox--colors",
    // The color only shows when the checkbox is selected
    prepare: async (page) => {
      for (const label of await page.locator("#storybook-root label").all()) await label.click();
      await expect(page.getByRole("checkbox", { checked: false })).toHaveCount(0);
      await page.mouse.move(0, 0);
    },
  },
  { id: "components-checkboxgroup--invalid" },
  { id: "components-code--in-paragraph" },
  { id: "components-divider--default" },
  { id: "components-input--all-states" },
  { id: "components-label--all-states" },
  { id: "components-link--colors" },
  { id: "components-menu--controlled" },
  {
    id: "components-modal--default",
    prepare: async (page) => {
      await page.getByRole("button", { name: "Open Modal" }).click();
      await page.getByRole("dialog").waitFor();
    },
    viewport: true,
  },
  { id: "components-numberinput--states" },
  { id: "components-progressbar--colors" },
  { id: "components-radio--all-variants" },
  { id: "components-radiogroup--invalid" },
  {
    id: "components-select--single-selection",
    prepare: async (page) => {
      await page.getByRole("combobox").click();
      await page.getByRole("listbox").waitFor();
    },
    viewport: true,
  },
  {
    id: "components-skeleton--shapes",
    // The story sizes it with Tailwind classes, which Storybook does not load
    prepare: async (page) => {
      await page.addStyleTag({ content: ".ui-skeleton { height: 1.5rem }" });
    },
  },
  { id: "components-spinner--colors" },
  { id: "components-switch--with-group" },
  { id: "components-textarea--invalid" },
  { id: "components-toast--variants" },
  {
    id: "components-tooltip--default",
    prepare: async (page) => {
      await page.getByRole("button", { name: "Hover me" }).hover();
      await page.getByRole("tooltip").waitFor();
    },
    viewport: true,
  },
  { id: "icons-menubaricon--all-colors" },
  // Follows the system theme, so it also covers prefers-color-scheme
  { id: "theming-themeprovider--default" },
  { id: "theming-themetoggle--default" },
  { id: "layout-applayout--push-mode", viewport: true },
  { id: "layout-applayout--overlay-mode", viewport: true },
  { id: "layout-applayout--icon-mode", viewport: true },
  { id: "layout-applayout--none-mode", viewport: true },
  { id: "layout-footer--multi-column", viewport: true },
  { id: "layout-topbar--gradient-background", viewport: true },
];
