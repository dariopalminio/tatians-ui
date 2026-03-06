"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import type { MenuInfo, MenuItem, MenuProps, NormalizedMenuItem } from "./Menu.types";
import {
  buildKeyPath,
  createMenuInfo,
  filterExistingKeys,
  getMenuItemTestId,
  getMenuTestId,
  getMenuToggleTestId,
  getResolvedState,
  toNormalizedItems,
} from "./Menu.utils";
import "./Menu.css";

function collectAllKeys(items: NormalizedMenuItem[]): Set<string> {
  const keys = new Set<string>();

  const walk = (nodes: NormalizedMenuItem[]) => {
    for (const node of nodes) {
      keys.add(node.key);
      if (node.children?.length) {
        walk(node.children);
      }
    }
  };

  walk(items);
  return keys;
}

function collectDepthMap(items: NormalizedMenuItem[]): Map<string, number> {
  const map = new Map<string, number>();

  const walk = (nodes: NormalizedMenuItem[], depth: number) => {
    for (const node of nodes) {
      map.set(node.key, depth);
      if (node.children?.length) {
        walk(node.children, depth + 1);
      }
    }
  };

  walk(items, 0);
  return map;
}

export function Menu({
  items,
  mode = "inline",
  selectedKeys,
  defaultSelectedKeys = [],
  openKeys,
  defaultOpenKeys = [],
  onSelect,
  onOpenChange,
  collapsed = false,
  className,
  testId,
  "aria-label": ariaLabel = "Sidebar menu",
}: MenuProps) {
  const normalizedItems = useMemo(() => toNormalizedItems(items), [items]);
  const knownKeys = useMemo(() => collectAllKeys(normalizedItems), [normalizedItems]);
  const depthMap = useMemo(() => collectDepthMap(normalizedItems), [normalizedItems]);
  const menuRef = useRef<HTMLElement>(null);

  const [internalSelectedKeys, setInternalSelectedKeys] = useState<string[]>(
    filterExistingKeys(defaultSelectedKeys, knownKeys),
  );
  const [internalOpenKeys, setInternalOpenKeys] = useState<string[]>(
    filterExistingKeys(defaultOpenKeys, knownKeys),
  );

  useEffect(() => {
    setInternalSelectedKeys((prev) => filterExistingKeys(prev, knownKeys));
    setInternalOpenKeys((prev) => filterExistingKeys(prev, knownKeys));
  }, [knownKeys]);

  const resolvedSelectedKeys = getResolvedState(
    selectedKeys ? filterExistingKeys(selectedKeys, knownKeys) : undefined,
    internalSelectedKeys,
  );
  const resolvedOpenKeys = getResolvedState(
    openKeys ? filterExistingKeys(openKeys, knownKeys) : undefined,
    internalOpenKeys,
  );

  const menuRootTestId = getMenuTestId(testId);

  const isOpen = (key: string): boolean => resolvedOpenKeys.includes(key);
  const isSelected = (key: string): boolean => resolvedSelectedKeys.includes(key);

  const setOpenKeysState = (next: string[]) => {
    if (!openKeys) {
      setInternalOpenKeys(next);
    }
    onOpenChange?.(next);
  };

  const setSelectedKeysState = (next: string[]) => {
    if (!selectedKeys) {
      setInternalSelectedKeys(next);
    }
  };

  const handleSelect = (
    item: NormalizedMenuItem,
    keyPath: string[],
    source: MenuInfo["source"],
  ) => {
    if (item.disabled || item.type !== "item" || item.children?.length) {
      return;
    }

    const nextSelected = [item.key];
    setSelectedKeysState(nextSelected);

    onSelect?.(
      createMenuInfo({
        key: item.key,
        keyPath,
        href: item.href,
        source,
        selectedKeysSnapshot: nextSelected,
        openKeysSnapshot: resolvedOpenKeys,
      }),
    );
  };

  const toggleSubmenu = (item: NormalizedMenuItem) => {
    if (!item.children?.length || item.disabled) {
      return;
    }

    const depth = depthMap.get(item.key) ?? 0;
    const isCurrentlyOpen = isOpen(item.key);

    let nextOpen = resolvedOpenKeys.filter((key) => {
      const currentDepth = depthMap.get(key) ?? 0;
      return currentDepth !== depth;
    });

    if (!isCurrentlyOpen) {
      nextOpen = [...nextOpen, item.key];
    }

    setOpenKeysState(nextOpen);
  };

  const handleItemKeyDown = (
    event: KeyboardEvent<HTMLElement>,
    item: NormalizedMenuItem,
    keyPath: string[],
  ) => {
    const rootElement = menuRef.current;
    const focusableElements = rootElement
      ? Array.from(
          rootElement.querySelectorAll<HTMLElement>(
            "a.ui-menu__link,button.ui-menu__button,button.ui-menu__toggle",
          ),
        ).filter((node) => !node.hasAttribute("disabled") && node.getAttribute("aria-disabled") !== "true")
      : [];

    const currentIndex = focusableElements.findIndex((element) => element === event.currentTarget);

    const focusByIndex = (index: number) => {
      if (!focusableElements.length) {
        return;
      }
      focusableElements[index]?.focus();
    };

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (item.children?.length) {
        toggleSubmenu(item);
        return;
      }
      handleSelect(item, keyPath, "keyboard");
      return;
    }

    if (event.key === "ArrowRight" && item.children?.length && !isOpen(item.key)) {
      event.preventDefault();
      toggleSubmenu(item);
      return;
    }

    if (event.key === "ArrowLeft" && item.children?.length && isOpen(item.key)) {
      event.preventDefault();
      toggleSubmenu(item);
      return;
    }

    if (event.key === "Escape" && item.children?.length && isOpen(item.key)) {
      event.preventDefault();
      toggleSubmenu(item);
      return;
    }

    if (event.key === "ArrowDown" && currentIndex >= 0) {
      event.preventDefault();
      focusByIndex((currentIndex + 1) % focusableElements.length);
      return;
    }

    if (event.key === "ArrowUp" && currentIndex >= 0) {
      event.preventDefault();
      focusByIndex((currentIndex - 1 + focusableElements.length) % focusableElements.length);
      return;
    }

    if (event.key === "Home") {
      event.preventDefault();
      focusByIndex(0);
      return;
    }

    if (event.key === "End") {
      event.preventDefault();
      focusByIndex(Math.max(focusableElements.length - 1, 0));
    }
  };

  const renderNodes = (nodes: NormalizedMenuItem[], depth = 0, parentPath: string[] = []) => {
    return nodes.map((item) => {
      const keyPath = buildKeyPath(parentPath, item.key);
      const hasChildren = !!item.children?.length;
      const open = hasChildren ? isOpen(item.key) : false;
      const selected = isSelected(item.key);

      if (collapsed && depth > 0) {
        return null;
      }

      if (item.type === "divider") {
        return <li key={item.key} className="ui-menu__divider" role="separator" aria-orientation="horizontal" />;
      }

      if (item.type === "group") {
        return (
          <li key={item.key} className="ui-menu__group">
            <span className="ui-menu__group-label">{item.label}</span>
            {hasChildren ? <ul className="ui-menu__list">{renderNodes(item.children!, depth + 1, keyPath)}</ul> : null}
          </li>
        );
      }

      const classes = [
        "ui-menu__item",
        selected && "ui-menu__item--active",
        open && "ui-menu__item--open",
        item.disabled && "ui-menu__item--disabled",
      ]
        .filter(Boolean)
        .join(" ");

      const startContent = item.startContent;
      const endContent = item.endContent;
      const labelTitle = typeof item.label === "string" ? item.label : undefined;

      const content = hasChildren ? (
        <button
          type="button"
          className="ui-menu__toggle"
          data-testid={getMenuToggleTestId(item.key)}
          aria-expanded={open}
          aria-controls={`ui-menu-submenu-${item.key}`}
          disabled={item.disabled}
          onClick={() => toggleSubmenu(item)}
          onKeyDown={(event) => handleItemKeyDown(event, item, keyPath)}
          title={labelTitle}
        >
          {startContent ? <span className="ui-menu__icon" aria-hidden="true">{startContent}</span> : null}
          <span className="ui-menu__label">{item.label}</span>
          {endContent ? <span className="ui-menu__meta">{endContent}</span> : null}
          <span className="ui-menu__arrow" aria-hidden="true">{open ? "v" : ">"}</span>
        </button>
      ) : item.href ? (
        <a
          href={item.href}
          className="ui-menu__link"
          data-testid={getMenuItemTestId(item.key)}
          aria-current={selected ? "page" : undefined}
          aria-disabled={item.disabled || undefined}
          onClick={(event) => {
            if (item.disabled) {
              event.preventDefault();
              return;
            }

            // Keep SPA navigation when consumer handles routing with onSelect.
            const hasModifiedIntent =
              event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
            if (onSelect && !hasModifiedIntent) {
              event.preventDefault();
            }

            handleSelect(item, keyPath, "mouse");
          }}
          onKeyDown={(event) => handleItemKeyDown(event, item, keyPath)}
          title={labelTitle}
        >
          {startContent ? <span className="ui-menu__icon" aria-hidden="true">{startContent}</span> : null}
          <span className="ui-menu__label">{item.label}</span>
          {endContent ? <span className="ui-menu__meta">{endContent}</span> : null}
        </a>
      ) : (
        <button
          type="button"
          className="ui-menu__button"
          data-testid={getMenuItemTestId(item.key)}
          disabled={item.disabled}
          aria-current={selected ? "page" : undefined}
          onClick={() => handleSelect(item, keyPath, "mouse")}
          onKeyDown={(event) => handleItemKeyDown(event, item, keyPath)}
          title={labelTitle}
        >
          {startContent ? <span className="ui-menu__icon" aria-hidden="true">{startContent}</span> : null}
          <span className="ui-menu__label">{item.label}</span>
          {endContent ? <span className="ui-menu__meta">{endContent}</span> : null}
        </button>
      );

      return (
        <li key={item.key} className={classes}>
          {content}
          {hasChildren ? (
            <ul
              id={`ui-menu-submenu-${item.key}`}
              className={["ui-menu__submenu", open && "ui-menu__submenu--open"].filter(Boolean).join(" ")}
            >
              {renderNodes(item.children!, depth + 1, keyPath)}
            </ul>
          ) : null}
        </li>
      );
    });
  };

  const classes = ["ui-menu", `ui-menu--${mode}`, collapsed && "ui-menu--collapsed", className]
    .filter(Boolean)
    .join(" ");

  return (
    <nav ref={menuRef} className={classes} aria-label={ariaLabel} data-testid={menuRootTestId}>
      <ul className="ui-menu__list">
        {renderNodes(normalizedItems)}
      </ul>
    </nav>
  );
}

export type { MenuItem, MenuInfo, MenuProps };
