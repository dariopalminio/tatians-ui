import { PlaywrightWorld } from '../support/world';
import { LayoutPage } from '../pages/LayoutPage';

export type LayoutWorld = PlaywrightWorld & { layoutPage?: LayoutPage };

/**
 * Resolve the LayoutPage for the current scenario.
 *
 * The layout steps are shared by several features and `I set the viewport` can run
 * before any navigation step, so the Page Object is created on first use instead of
 * being assigned by a single Given.
 */
export function layoutPage(world: LayoutWorld): LayoutPage {
  if (!world.layoutPage) world.layoutPage = new LayoutPage(world.page);
  return world.layoutPage;
}
