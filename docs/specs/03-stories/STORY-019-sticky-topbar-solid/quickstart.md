# Quickstart: Sticky Transparent-to-Solid Topbar

## 1. Configure AppLayout + Topbar

```tsx
<AppLayout hasSider sidebarMode="push" sidebarDefaultOpen={false}>
  <Sidebar collapsible>{/* navigation */}</Sidebar>
  <Topbar sticky>{/* header content */}</Topbar>
  <Content>{/* long page */}</Content>
</AppLayout>
```

Expected behavior:
- Topbar remains visible when `sticky` is enabled.
- Sidebar stays accessible according to selected layout mode.

## 2. Transparent at top, solid on scroll

```tsx
<Topbar sticky>{/* topbar content */}</Topbar>
```

Manual validation steps:
1. Load page at scroll top: topbar appears transparent.
2. Scroll past threshold: topbar switches to solid with clear separation.
3. Scroll back to top: topbar returns to transparent state.

## 3. Validate no visual jump

Expected behavior:
- Topbar height is stable during mode changes.
- No abrupt position change of topbar internal elements.

## 4. Validate sidebar fixed-top compatibility

Manual validation steps:
1. Use a long page with sidebar enabled.
2. Scroll repeatedly.
3. Confirm topbar and sidebar remain accessible and visually coherent.

## 5. Accessibility checks

Expected behavior:
- Focus visibility remains clear in both transparent and solid states.
- With reduced-motion preference, transitions are minimized.
