/** Support for the contrast tests of the tokens, which read the CSS files. Not part of the package. */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

/** WCAG 2.1 AA for normal text. */
export const MIN_TEXT_CONTRAST = 4.5;

/** WCAG 2.1 AA for the graphics that convey something, such as a border or the focus outline. */
export const MIN_GRAPHIC_CONTRAST = 3;

const TOKENS_DIR = resolve(process.cwd(), 'src/tokens');

export type Tokens = Map<string, string>;

/** Custom properties declared in the block that starts at the given selector. */
function readBlock(file: string, selector: string): Tokens {
  const css = readFileSync(resolve(TOKENS_DIR, file), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  const start = css.indexOf(`${selector} {`);
  if (start === -1) throw new Error(`${selector} not found in ${file}`);
  const block = css.slice(start, css.indexOf('}', start));
  return new Map(
    [...block.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [name, value.trim()])
  );
}

const primitives = readBlock('primitives.css', ':root');

/** Hex color of a semantic token, which holds a hex value or points to a primitive. */
function colorOf(tokens: Tokens, name: string): string {
  const value = tokens.get(name) ?? '';
  const color = primitives.get(value.match(/^var\((--[\w-]+)\)$/)?.[1] ?? '') ?? value;
  if (!/^#[0-9a-f]{6}$/i.test(color)) throw new Error(`${name} has no hex color: "${value}"`);
  return color;
}

function luminance(hex: string): number {
  const [red, green, blue] = [1, 3, 5]
    .map((index) => parseInt(hex.slice(index, index + 2), 16) / 255)
    .map((channel) => (channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4));
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

/** Contrast ratio between two color tokens of a theme. */
export function contrastOf(tokens: Tokens, first: string, second: string): number {
  const [darker, lighter] = [first, second]
    .map((name) => luminance(colorOf(tokens, name)))
    .sort((a, b) => a - b);
  return (lighter + 0.05) / (darker + 0.05);
}

/** Every block that declares the color tokens, the one without JavaScript included. */
export const THEMES = [
  { theme: 'light', tokens: readBlock('semantic-light.css', '[data-theme="light"]') },
  { theme: 'dark', tokens: readBlock('semantic-dark.css', '[data-theme="dark"]') },
  {
    theme: 'dark without JavaScript',
    tokens: readBlock('semantic-dark.css', ':root:not([data-theme])'),
  },
];
