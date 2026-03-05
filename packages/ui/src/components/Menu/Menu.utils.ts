import type { MenuInfo, MenuItem, NormalizedMenuItem } from "./Menu.types";

const DEFAULT_ITEM_TYPE = "item" as const;

function createKeyPath(parentPath: string[], key: string): string[] {
  return [...parentPath, key];
}

export function buildKeyPath(parentPath: string[], key: string): string[] {
  return createKeyPath(parentPath, key);
}

export function getResolvedState<T>(
  controlled: T | undefined,
  uncontrolled: T,
): T {
  return controlled ?? uncontrolled;
}

export function getMenuTestId(testId?: string): string {
  return testId || "ui-menu";
}

export function getMenuItemTestId(itemKey: string): string {
  return `ui-menu-item-${itemKey}`;
}

export function getMenuToggleTestId(itemKey: string): string {
  return `ui-menu-toggle-${itemKey}`;
}

export function toNormalizedItems(
  items: MenuItem[],
  seen = new Set<string>(),
): NormalizedMenuItem[] {
  const normalized: NormalizedMenuItem[] = [];

  for (const item of items) {
    if (!item.key) {
      continue;
    }

    if (seen.has(item.key)) {
      if (process.env.NODE_ENV === "development") {
        // Warn once per duplicate occurrence to keep diagnostics actionable.
        console.warn(`Menu: duplicate key \"${item.key}\" detected. Ignoring later occurrence.`);
      }
      continue;
    }

    seen.add(item.key);

    const type = item.type ?? DEFAULT_ITEM_TYPE;
    const children = item.children?.length
      ? toNormalizedItems(item.children, seen)
      : undefined;

    normalized.push({
      ...item,
      type,
      children,
    });
  }

  return normalized;
}

export function filterExistingKeys(
  candidateKeys: string[],
  keySet: Set<string>,
): string[] {
  return candidateKeys.filter((key) => keySet.has(key));
}

export function createMenuInfo(params: {
  key: string;
  keyPath: string[];
  href?: string;
  source: MenuInfo["source"];
  selectedKeysSnapshot: string[];
  openKeysSnapshot: string[];
}): MenuInfo {
  return {
    key: params.key,
    keyPath: params.keyPath,
    href: params.href,
    source: params.source,
    selectedKeysSnapshot: params.selectedKeysSnapshot,
    openKeysSnapshot: params.openKeysSnapshot,
  };
}

export function getRootSubmenuKeys(items: NormalizedMenuItem[]): Set<string> {
  return new Set(
    items
      .filter((item) => item.type === "item" && !!item.children?.length)
      .map((item) => item.key),
  );
}
