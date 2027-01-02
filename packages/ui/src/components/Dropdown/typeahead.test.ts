import { describe, it, expect } from "vitest";
import { findMatch } from "./typeahead";

const LABELS = ["Edit", "Duplicate", "Eject", "Export"];
const [EDIT, DUPLICATE, EJECT, EXPORT] = LABELS.keys();
const NONE = -1;

describe("findMatch", () => {
  it.each<[string, number, string, number]>([
    ["one letter goes to the next label that starts with it", EDIT, "e", EJECT],
    ["one letter wraps around at the end", EXPORT, "e", EDIT],
    ["one letter stays on the only label that starts with it", DUPLICATE, "d", DUPLICATE],
    ["the same letter repeated is one letter", EDIT, "eee", EJECT],
    ["several letters are a text, and the current label counts", EDIT, "ed", EDIT],
    ["several letters go on to the next label that starts with them", EDIT, "ex", EXPORT],
    ["several letters wrap around at the end", EXPORT, "du", DUPLICATE],
    ["a text longer than the label does not match it", EDIT, "edits", NONE],
    ["a text in the middle of a label does not match it", EDIT, "port", NONE],
    ["a letter that no label starts with has no match", EDIT, "z", NONE],
  ])("%s", (_case, current, text, expected) => {
    expect(findMatch(LABELS, current, text)).toBe(expected);
  });

  it.each(["E", "EX", "eX"])("does not tell '%s' from the same text in lower case", (text) => {
    expect(findMatch(LABELS, DUPLICATE, text)).toBe(
      findMatch(LABELS, DUPLICATE, text.toLowerCase())
    );
  });

  it("does not tell the capital letters of the labels either", () => {
    expect(findMatch(["EDIT", "DELETE"], 0, "de")).toBe(1);
  });

  it("ignores the spaces around a label", () => {
    expect(findMatch(["Edit", "\n  Delete\n"], 0, "de")).toBe(1);
  });

  it.each(["e", "ed"])("starts from the first label without a current one, with '%s'", (text) => {
    expect(findMatch(LABELS, NONE, text)).toBe(EDIT);
  });

  it("has no match without labels", () => {
    expect(findMatch([], NONE, "e")).toBe(NONE);
  });
});
