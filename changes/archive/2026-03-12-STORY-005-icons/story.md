---
alwaysApply: false
type: story
id: STORY-005
slug: STORY-005-icons
status: COMPLETED
substatus: DONE
parent: EPIC-001-mvp
created: 2026-03-12
---

## ADDED Requirements

### Requirement: Iconos como componentes SVG inline
La librería SHALL exportar un conjunto de iconos como componentes React que renderizan SVG inline. Cada icono SHALL aceptar props estándar de SVG (`width`, `height`, `className`, `style`, etc.) y heredar el `color` de CSS (`currentColor`).

#### Scenario: Icono renderizado como SVG
- **WHEN** se renderiza `<HomeIcon>`
- **THEN** el DOM contiene un elemento `<svg>` con el path del icono

#### Scenario: Color heredado del CSS
- **WHEN** el icono está dentro de un elemento con `color: red`
- **THEN** el SVG usa `currentColor` y adopta el color rojo

### Requirement: Conjunto de iconos exportados
La librería SHALL exportar al menos los siguientes iconos: MenuBarIcon, AddIcon, EditIcon, TrashIcon, CloseIcon, HomeIcon, AlertIcon, StarIcon, PaletteIcon, ComponentsIcon, ButtonIcon, CheckboxIcon, DividerIcon, ModalIcon, LayoutIcon, BoxIcon, CpuIcon, AccessibilityIcon, ZapIcon, ShieldCheckIcon, Code2Icon, LayersIcon, GlobeIcon, TerminalIcon, GithubIcon, TwitterIcon, DiscordIcon, ArrowRightIcon, CheckCircle2Icon, MenuIcon, ComponentIcon, SparklesIcon.

#### Scenario: Iconos disponibles en el módulo
- **WHEN** se importa `{ HomeIcon, CloseIcon }` desde el paquete
- **THEN** ambos componentes son funciones React válidas y renderizables

### Requirement: Dimensiones configurables
Los iconos SHALL tener un tamaño por defecto (tipicamente 24×24px) y permitir override via `width` y `height`.

#### Scenario: Tamaño custom via props
- **WHEN** se renderiza `<HomeIcon width={32} height={32}>`
- **THEN** el SVG tiene `width="32"` y `height="32"`
