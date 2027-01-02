import { describe, expect, it } from 'vitest';
import { contrastOf, MIN_TEXT_CONTRAST, THEMES } from './contrast';

// Raised surfaces are the background of Card and Modal, which often hold forms.
const SURFACES = ['--ui-bg-surface', '--ui-bg-surface-raised'];

describe('--ui-status-error', () => {
  describe.each(THEMES)('in the $theme theme', ({ tokens }) => {
    it.each(SURFACES)('is readable as text on %s', (surface) => {
      const ratio = contrastOf(tokens, '--ui-status-error', surface);
      expect(ratio).toBeGreaterThanOrEqual(MIN_TEXT_CONTRAST);
    });
  });
});
