// @vitest-environment jsdom
// Not happy-dom, which ignores the default styles of the browser and the disabled fieldsets.
import { afterEach, describe, expect, it } from "vitest";
import { hasTabbableContent } from "./hasTabbableContent";

function containerWith(html: string): HTMLElement {
  const container = document.createElement("div");
  container.innerHTML = html;
  document.body.append(container);
  return container;
}

describe("hasTabbableContent", () => {
  afterEach(() => {
    document.body.replaceChildren();
  });

  it.each([
    ["a button", "<button>Save</button>"],
    ["a link", '<a href="#more">More</a>'],
    ["a field", "<p><input></p>"],
    ["a select", "<select></select>"],
    ["a text area", "<textarea></textarea>"],
    ["a disclosure", "<details><summary>More</summary></details>"],
    ["a player with controls", "<audio controls></audio>"],
    ["an embedded page", "<iframe></iframe>"],
    ["an editable text", "<div contenteditable>Text</div>"],
    ["an element with a tab stop", '<div tabindex="0">Text</div>'],
    ["an available control after a disabled one", "<button disabled></button><button></button>"],
    ["a visible control in an invisible element", '<div style="visibility: hidden"><button style="visibility: visible"></button></div>'],
  ])("finds %s", (_content, html) => {
    expect(hasTabbableContent(containerWith(html))).toBe(true);
  });

  it.each([
    ["nothing", ""],
    ["only text", "<p>Text</p>"],
    ["a disabled control", "<button disabled></button>"],
    ["a field in a disabled fieldset", "<fieldset disabled><input></fieldset>"],
    ["a field of type hidden", '<input type="hidden">'],
    ["a hidden control", "<button hidden></button>"],
    ["a control in a hidden element", "<div hidden><p><button></button></p></div>"],
    ["a control in an element without display", '<div style="display: none"><button></button></div>'],
    ["a control in an invisible element", '<div style="visibility: hidden"><button></button></div>'],
    ["a control in an inert element", "<div inert><button></button></div>"],
    ["a control out of the tab order", '<button tabindex="-1"></button>'],
    ["an anchor without a destination", "<a>More</a>"],
    ["a player without controls", "<audio></audio>"],
    ["a text that is not editable", '<div contenteditable="false">Text</div>'],
  ])("does not find %s", (_content, html) => {
    expect(hasTabbableContent(containerWith(html))).toBe(false);
  });

  it("does not look outside the container", () => {
    const container = containerWith("Text");
    container.before(document.createElement("button"));
    container.tabIndex = 0;
    expect(hasTabbableContent(container)).toBe(false);
  });
});
