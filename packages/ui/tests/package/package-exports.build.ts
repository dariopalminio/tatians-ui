/**
 * Checks the built package as its consumers get it. Needs `pnpm build` first.
 * Run it with `pnpm test:build`; `pnpm test` does not include it.
 */
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve } from "node:path";
import { createElement, type FunctionComponent } from "react";
import { renderToString } from "react-dom/server";
import { describe, it, expect } from "vitest";

const PACKAGE_NAME = "@tatians-react-ui-lib/ui";
const DIST = resolve(__dirname, "../../dist");

const requirePackage = createRequire(import.meta.url);
const firstLineOf = (file: string) => readFileSync(resolve(DIST, file), "utf8").split(/\r?\n/, 1)[0];

type PackageExports = { Toast: FunctionComponent<{ title: string }> };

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
    const exported = readFileSync(resolve(DIST, file), "utf8").match(/export \{([^}]*)\}/)?.[1] ?? "";
    const names = exported.split(",").map((name) => name.replace(/\btype\b/, "").trim());
    expect(names).toEqual(expect.arrayContaining(["Toast", "ToastProps", "ToastVariant"]));
  });
});
