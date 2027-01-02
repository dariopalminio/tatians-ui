/**
 * Finds the label that the text typed on the menu goes to. The search wraps around at the
 * end, and ignores the case.
 *
 * - One letter, or the same one repeated, looks from the label after the current one, so
 *   that repeating a letter goes through the labels that start with it.
 * - Several different letters look from the current label: after typing "e", which has
 *   found "Edit", the "d" of "ed" must not skip it.
 *
 * @param labels Labels to search, in order.
 * @param current Index of the current label, or -1 if there is none.
 * @param text Text typed so far. It must not be empty.
 * @returns Index of the label found, or -1 without a match.
 */
export function findMatch(labels: string[], current: number, text: string): number {
  const letters = [...text.toLowerCase()];
  const isSameLetter = letters.every((letter) => letter === letters[0]);
  const start = isSameLetter ? letters[0] : letters.join("");
  const first = isSameLetter ? current + 1 : Math.max(current, 0);

  const order = labels.map((_, offset) => (first + offset) % labels.length);
  return order.find((index) => labels[index].trim().toLowerCase().startsWith(start)) ?? -1;
}
