/** Elements that the Tab key reaches, unless they are disabled, hidden or out of the tab order. */
const TABBABLE = [
  "a[href]",
  "area[href]",
  "button",
  'input:not([type="hidden"])',
  "select",
  "textarea",
  "summary",
  "iframe",
  "audio[controls]",
  "video[controls]",
  '[contenteditable]:not([contenteditable="false"])',
  "[tabindex]",
]
  .map((selector) => `${selector}:not(:disabled):not([tabindex^="-"])`)
  .join(", ");

/** Attributes that decide, by themselves or through the CSS, whether the Tab key reaches an element. */
export const TABBABLE_ATTRIBUTES = [
  "class",
  "contenteditable",
  "controls",
  "disabled",
  "hidden",
  "href",
  "inert",
  "style",
  "tabindex",
  "type",
];

function isHidden(element: Element, container: Element): boolean {
  if (["hidden", "collapse"].includes(getComputedStyle(element).visibility)) return true;
  for (let node: Element | null = element; node && node !== container; node = node.parentElement) {
    if (node.hasAttribute("inert") || getComputedStyle(node).display === "none") return true;
  }
  return false;
}

/** Whether the Tab key reaches any element inside the container, which must be visible. */
export function hasTabbableContent(container: Element): boolean {
  return Array.from(container.querySelectorAll(TABBABLE)).some(
    (element) => !isHidden(element, container)
  );
}
