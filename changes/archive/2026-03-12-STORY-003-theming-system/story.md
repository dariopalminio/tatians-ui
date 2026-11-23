---
alwaysApply: false
type: story
id: STORY-003
slug: STORY-003-theming-system
status: COMPLETED
substatus: DONE
parent: EPIC-001-mvp
created: 2026-03-12
---

## ADDED Requirements

### Requirement: ThemeProvider como contexto global
`ThemeProvider` SHALL envolver la aplicación y proporcionar el contexto de tema a todos sus descendientes. Acepta `initialTheme` ('light'|'dark') y `persistKey` (clave de localStorage). Cuando no se provee `initialTheme`, la estrategia de inicialización SHALL ser: localStorage → `prefers-color-scheme` → 'light'.

#### Scenario: Tema inicializado desde localStorage
- **WHEN** existe `ui-theme-preference` en localStorage con valor 'dark'
- **THEN** ThemeProvider inicializa el tema en 'dark' sin parpadeo

#### Scenario: Tema inicializado desde preferencia del sistema
- **WHEN** no hay valor en localStorage y el sistema tiene `prefers-color-scheme: dark`
- **THEN** ThemeProvider inicializa el tema en 'dark'

### Requirement: Hook useTheme
El hook `useTheme()` SHALL retornar `{ theme, setTheme, toggleTheme }`. `theme` es 'light'|'dark'. `setTheme(theme)` cambia el tema. `toggleTheme()` alterna entre 'light' y 'dark'. El hook MUST lanzar error si se usa fuera de `ThemeProvider`.

#### Scenario: toggleTheme alterna el tema
- **WHEN** el tema actual es 'light' y se llama `toggleTheme()`
- **THEN** el tema cambia a 'dark' y se aplica `data-theme="dark"` en `<html>`

#### Scenario: Uso fuera de ThemeProvider
- **WHEN** se usa `useTheme()` sin un ThemeProvider ancestral
- **THEN** se lanza un error descriptivo

### Requirement: Aplicación del tema vía data-theme
El tema SHALL aplicarse estableciendo `data-theme="light"` o `data-theme="dark"` en el elemento `<html>`. El cambio de tema MUST ser inmediato (sin transición de página). El CSS de tokens semánticos responde a este atributo.

#### Scenario: Atributo data-theme en html
- **WHEN** el usuario selecciona tema 'dark'
- **THEN** el elemento `<html>` tiene `data-theme="dark"`

### Requirement: Persistencia de tema en localStorage
El tema seleccionado SHALL persistirse automáticamente en localStorage bajo la clave `ui-theme-preference` (o la clave custom de `persistKey`). La persistencia SHALL actualizarse en cada cambio de tema.

#### Scenario: Persistencia tras selección
- **WHEN** el usuario cambia el tema a 'dark'
- **THEN** localStorage contiene `"ui-theme-preference": "dark"`

### Requirement: Script SSR themeScript para prevenir FOUC
La función `themeScript` SHALL retornar una cadena de JavaScript inline lista para inyectarse en `<head>` de la página HTML. El script SHALL leer localStorage y aplicar `data-theme` en `<html>` antes del primer render, eliminando el flash de tema incorrecto (FOUC).

#### Scenario: Tema aplicado antes del render
- **WHEN** el script se inyecta en `<head>` y la página carga con tema 'dark' en localStorage
- **THEN** el `<html>` ya tiene `data-theme="dark"` antes de que React hidrate

### Requirement: ThemeToggle como componente de conveniencia
`ThemeToggle` SHALL ser un componente botón que llama a `toggleTheme()` al hacer clic. Requiere estar dentro de `ThemeProvider`.

#### Scenario: Clic en ThemeToggle alterna el tema
- **WHEN** el usuario hace clic en `ThemeToggle` con tema actual 'light'
- **THEN** el tema cambia a 'dark'
