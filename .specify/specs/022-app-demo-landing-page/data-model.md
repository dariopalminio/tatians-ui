# Data Model - 022 App Demo Landing Page Refactor

## Overview
This feature is frontend-only and does not introduce persistent storage. The data model is a UI/domain model for rendering landing sections consistently and testably.

## Entities

### 1) LandingPageModel
- Purpose: Root composition model for all landing sections shown on `/home`.
- Fields:
  - `id: "home"`
  - `locale: "en"`
  - `sections: LandingSection[]`
  - `themeMode: "light" | "dark"`
- Relationships:
  - Owns many `LandingSection` entries.
- Validation rules:
  - `locale` must be `en`.
  - `sections` must include all required section kinds: `hero`, `features`, `principles`, `ai`, `showcase`, `cta`, `footer`.

### 2) LandingSection
- Purpose: Normalized section descriptor used by composition and testing.
- Fields:
  - `key: "hero" | "features" | "principles" | "ai" | "showcase" | "cta" | "footer"`
  - `title: string`
  - `visible: boolean`
  - `order: number`
- Validation rules:
  - `order` unique per section.
  - `title` non-empty and English-only copy.

### 3) CtaAction
- Purpose: Encapsulates CTA behavior and destination contract.
- Fields:
  - `id: "get-started" | "view-components" | "get-started-now" | "read-documentation"`
  - `label: string`
  - `targetType: "internal-route" | "external-url"`
  - `target: string`
- Validation rules:
  - Internal CTA IDs must map to internal routes.
  - `read-documentation` must map to external URL.
  - Labels must be English.

### 4) ShowcaseGroup
- Purpose: Model for grouped showcase content.
- Fields:
  - `id: "buttons" | "cards" | "feedback"`
  - `title: string`
  - `items: ShowcaseItem[]`
- Validation rules:
  - Must contain all three groups required by spec.

### 5) ShowcaseItem
- Purpose: Renderable item for showcase examples.
- Fields:
  - `id: string`
  - `name: string`
  - `variant?: string`
  - `description?: string`
  - `iconName?: string`
- Validation rules:
  - Buttons group must include variants: `Primary`, `Secondary`, `Success`, `Ghost`.

### 6) FeatureItem
- Purpose: Technical value proposition items.
- Fields:
  - `id: string`
  - `title: string`
  - `description: string`
  - `iconName: string`
- Validation rules:
  - Must include at least `Type Safety`, `Performance`, `Customization`.

### 7) PrincipleItem
- Purpose: Design philosophy items.
- Fields:
  - `id: string`
  - `title: string`
  - `description: string`
- Validation rules:
  - Must include core principles content and remain concise/English.

### 8) FooterColumn
- Purpose: Footer information architecture.
- Fields:
  - `id: "product" | "community" | "legal"`
  - `title: string`
  - `links: FooterLink[]`
- Validation rules:
  - All three required columns must exist.

### 9) FooterLink
- Purpose: Footer navigable link.
- Fields:
  - `label: string`
  - `href: string`
  - `isExternal: boolean`
- Validation rules:
  - External links require secure `https` URLs.

## State Transitions

### Theme state
- `light -> dark`
- `dark -> light`
- Trigger: Theme toggle/system preference handling in demo layout.

### Hero loading state (if skeleton retained)
- `loading -> loaded`
- Trigger: component mounted timeout completion.

### CTA interaction state
- `idle -> focused -> activated`
- Trigger: keyboard/tab focus and click/Enter/Space activation.
