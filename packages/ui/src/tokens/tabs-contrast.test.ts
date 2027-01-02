import { describe, expect, it } from 'vitest';
import { contrastOf, MIN_GRAPHIC_CONTRAST, MIN_TEXT_CONTRAST, THEMES } from './contrast';

const COLORS = ['default', 'primary', 'secondary', 'success', 'warning', 'danger'];

/** Backgrounds of the page and of Card and Modal, where the tabs are placed. */
const SURFACES = ['--ui-bg-surface', '--ui-bg-surface-raised'];

/** Background of the list in the solid variant. */
const SOLID_LIST = '--ui-bg-muted';

describe.each(THEMES)('Tabs in the $theme theme', ({ tokens }) => {
  describe.each(COLORS)('with the %s color', (color) => {
    it('has a readable text on a filled tab', () => {
      const ratio = contrastOf(tokens, `--ui-tabs-${color}-solid-fg`, `--ui-tabs-${color}-solid-bg`);
      expect(ratio).toBeGreaterThanOrEqual(MIN_TEXT_CONTRAST);
    });

    it.each(SURFACES)('has a readable text on an underlined tab, on %s', (surface) => {
      const ratio = contrastOf(tokens, `--ui-tabs-${color}-fg`, surface);
      expect(ratio).toBeGreaterThanOrEqual(MIN_TEXT_CONTRAST);
    });

    it.each([...SURFACES, SOLID_LIST])('has a visible line or border on %s', (background) => {
      const ratio = contrastOf(tokens, `--ui-tabs-${color}-fg`, background);
      expect(ratio).toBeGreaterThanOrEqual(MIN_GRAPHIC_CONTRAST);
    });
  });

  it.each(SURFACES)('has a readable text on the tabs that are not selected, on %s', (surface) => {
    const ratio = contrastOf(tokens, '--ui-fg-muted', surface);
    expect(ratio).toBeGreaterThanOrEqual(MIN_TEXT_CONTRAST);
  });

  it('has a readable text on the tabs that are not selected, in the solid variant', () => {
    const ratio = contrastOf(tokens, '--ui-fg-default', SOLID_LIST);
    expect(ratio).toBeGreaterThanOrEqual(MIN_TEXT_CONTRAST);
  });

  it.each([...SURFACES, SOLID_LIST])('has a visible focus outline on %s', (background) => {
    const ratio = contrastOf(tokens, '--ui-border-focus', background);
    expect(ratio).toBeGreaterThanOrEqual(MIN_GRAPHIC_CONTRAST);
  });
});
