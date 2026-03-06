# 📐 **Sistema de Layout - Tatians UI**

## Visión General

El sistema de layout está diseñado para ser **flexible, extensible y semántico**, permitiendo a los desarrolladores elegir el comportamiento de navegación que mejor se adapte a su aplicación mediante una API simple basada en modos.

---

## 🏗️ **Arquitectura: Composición con Hook + Componentes Específicos**

El sistema sigue un patrón híbrido que separa claramente la **lógica** de la **presentación**:

```
AppLayout (orquestador)
├── useSidebar (hook de lógica central)
├── Topbar
├── Sidebar{Mode} (componente específico según el modo)
├── Content
└── Footer
```

### 🔹 Diagrama de Alto Nivel

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           APLICACIÓN CONSUMIDORA                            │
│  <AppLayout sidebarMode="push" sidebarDefaultOpen={true}>                   │
│    <Dashboard />                                                             │
│  </AppLayout>                                                                │
└─────────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                           APP LAYOUT (Orquestador)                          │
│  packages/ui/src/layout/AppLayout.tsx                                       │
├─────────────────────────────────────────────────────────────────────────────┤
│  ┌───────────────────────────────────────────────────────────────────────┐ │
│  │                       useSidebar HOOK                                  │ │
│  │  - Gestiona estado (sidebarOpen/sidebarExpanded/isVisuallyOpen)        │ │
│  │  - Métodos: open/close/toggle/setSidebarExpanded                       │ │
│  │  - Eventos globales (Escape, clic fuera)                               │ │
│  │  - Lógica independiente del modo                                       │ │
│  └───────────────────────────────────────────────────────────────────────┘ │
│                                      │                                      │
│  ┌───────────────────────────────────────────────────────────────────────┐ │
│  │                     RENDERIZACIÓN CONDICIONAL                          │ │
│  │                                                                         │ │
│  │  switch(sidebarMode) {                                                 │ │
│  │    case 'push':     → <SidebarPush sidebar={sidebar} />               │ │
│  │    case 'overlay':  → <SidebarOverlay sidebar={sidebar} />            │ │
│  │    case 'icon':     → <SidebarIcon sidebar={sidebar} />               │ │
│  │    case 'none':     → <SidebarNone />                                 │ │
│  │  }                                                                     │ │
│  └───────────────────────────────────────────────────────────────────────┘ │
│                                      │                                      │
│  ┌───────────────────────────────────────────────────────────────────────┐ │
│  │                         LAYOUT COMPLETO                                │ │
│  │  ┌─────────────────────────────────────────────────────────────────┐ │ │
│  │  │                           Topbar                                │ │ │
│  │  │  - Muestra ☰ en mobile (drawer/overlay)                         │ │ │
│  │  │  - En desktop icon, ☰ vive en Sidebar (no en Topbar)            │ │ │
│  │  └─────────────────────────────────────────────────────────────────┘ │ │
│  │                                                                         │ │
│  │  ┌─────────────────────────────────────────────────────────────────┐ │ │
│  │  │   Sidebar (según modo)     │            Content                 │ │ │
│  │  │                            │                                    │ │ │
│  │  │                            │                                    │ │ │
│  │  │                            │                                    │ │ │
│  │  └─────────────────────────────────────────────────────────────────┘ │ │
│  │                                                                         │ │
│  │  ┌─────────────────────────────────────────────────────────────────┐ │ │
│  │  │                           Footer                                │ │ │
│  │  └─────────────────────────────────────────────────────────────────┘ │ │
│  └───────────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────────┘
```

### Diagrama de Componentes y Relaciones

```
┌─────────────────────────────────────────────────────────────────────────────────────┐
│                              SISTEMA DE LAYOUT                                       │
├─────────────────────────────────────────────────────────────────────────────────────┤
│                                                                                       │
│  ┌─────────────────────────────────────────────────────────────────────────────────┐│
│  │                          COMPONENTES BASE                                        ││
│  ├─────────────────────────────────────────────────────────────────────────────────┤│
│  │                                                                                   ││
│  │  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐    ┌──────────────┐  ││
│  │  │   Topbar     │    │   Content    │    │   Footer     │    │   Sidebar    │  ││
│  │  │  (genérico)  │    │  (genérico)  │    │  (genérico)  │    │ (componente) │  ││
│  │  └──────────────┘    └──────────────┘    └──────────────┘    └──────────────┘  ││
│  │                                                                                   ││
│  └─────────────────────────────────────────────────────────────────────────────────┘│
│                                           │                                           │
│                                           ▼                                           │
│  ┌─────────────────────────────────────────────────────────────────────────────────┐│
│  │                    COMPONENTES ESPECÍFICOS POR MODO                             ││
│  ├─────────────────────────────────────────────────────────────────────────────────┤│
│  │                                                                                   ││
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌────┐                 ││
│  │  │ SidebarPush  │  │SidebarOverlay│  │  SidebarIcon │  │None│                 ││
│  │  │              │  │              │  │              │  │    │                 ││
│  │  │  • Desplaza  │  │  • Flotante  │  │  • Compacto  │  │ N/A│                 ││
│  │  │  • Push      │  │  • Overlay   │  │  • Hover/Focus│ │    │                 ││
│  │  │  • Ancho var │  │  • Escape    │  │  • Push-like │  │    │                 ││
│  │  └──────────────┘  └──────────────┘  └──────────────┘  └────┘                 ││
│  │                                                                                   ││
│  └─────────────────────────────────────────────────────────────────────────────────┘│
│                                           │                                           │
│                                           ▼                                           │
│  ┌─────────────────────────────────────────────────────────────────────────────────┐│
│  │                              HOOK COMPARTIDO                                     ││
│  ├─────────────────────────────────────────────────────────────────────────────────┤│
│  │                                                                                   ││
│  │  ┌─────────────────────────────────────────────────────────────────────────────┐││
│  │  │                            useSidebar                                        │││
│  │  ├─────────────────────────────────────────────────────────────────────────────┤││
│  │  │  Estado:                                                                    │││
│  │  │  • sidebarOpen: boolean     ← abierto/cerrado                                │││
│  │  │  • sidebarExpanded: boolean ← expansión temporal (modo icon)                 │││
│  │  │                                                                              │││
│  │  │  Métodos:                                                                   │││
│  │  │  • openSidebar() / closeSidebar() / toggleSidebar()                         │││
│  │  │  • setSidebarExpanded(boolean)                                               │││
│  │  │                                                                              │││
│  │  │  Eventos:                                                                    │││
│  │  │  • Escape → close() (en overlay)                                             │││
│  │  │  • Clic fuera → close() (en overlay)                                         │││
│  │  └─────────────────────────────────────────────────────────────────────────────┘││
│  └─────────────────────────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────────────────────────┘
```

### Diagrama de Flujo de Interacción

```
┌─────────────┐
│  USUARIO    │
└──────┬──────┘
       │
       ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                           INTERACCIÓN GENÉRICA                               │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  ┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐        │
│  │ Clic en ☰       │────▶│ open/toggle     │────▶│ Actualiza       │        │
│  │ (Topbar/Sidebar)│     │ (hook)          │     │ sidebarOpen     │        │
│  └─────────────────┘     └─────────────────┘     └────────┬────────┘        │
│                                                           │                   │
│                                                           ▼                   │
│  ┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐        │
│  │   Escape        │────▶│  sidebar.close  │────▶│  isOpen = false │        │
│  │  (tecla)        │     │  (hook)         │     │                 │        │
│  └─────────────────┘     └─────────────────┘     └─────────────────┘        │
│                                                           │                   │
│                                                           ▼                   │
│  ┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐        │
│  │ Hover/focus en  │────▶│ setSidebarExp.  │────▶│ sidebarExpanded │        │
│  │ sidebar icon    │     │ (true)          │     │ = true          │        │
│  └─────────────────┘     └─────────────────┘     └─────────────────┘        │
│                                                           │                   │
│                                                           ▼                   │
│  ┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐        │
│  │ Mouse out / blur│────▶│ setSidebarExp.  │────▶│ sidebarExpanded │        │
│  │                 │     │ (false)         │     │ = false         │        │
│  └─────────────────┘     └─────────────────┘     └─────────────────┘        │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                         RENDERIZACIÓN CONDICIONAL                           │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  hasSider && mode !== 'none' ?                                              │
│      true  ───────────────▶ Render sidebar según modo                       │
│      false ───────────────▶ No render sidebar                               │
│                                                                              │
│  Modo icon: rail siempre renderizado                                         │
│  compacto (default) / expandido temporal (hover/focus) / persistente       │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

### Diagrama de Flujo de Datos

```
                    ┌─────────────────────────────────────────────────────┐
                    │                      USUARIO                         │
                    └───────────────────────┬─────────────────────────────┘
                                            │
                                            ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                            TOPBAR                                       │
│  ┌───────────────────────────────────────────────────────────────────┐ │
│  │  mobile: toggleSidebar()                                          │ │
│  │  desktop push/overlay: openSidebar() cuando !isVisuallyOpen       │ │
│  │  desktop icon: no muestra botón de apertura en Topbar             │ │
│  └───────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────┘
                                            │
                                            ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                           useSidebar HOOK                               │
│  ┌───────────────────────────────────────────────────────────────────┐ │
│  │  Estado interno: sidebarOpen, sidebarExpanded, isVisuallyOpen     │ │
│  │  Métodos: openSidebar, closeSidebar, toggleSidebar,               │ │
│  │           setSidebarExpanded                                       │ │
│  │  Eventos: handleEscape, handleClickOutside                        │ │
│  └───────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────┘
                                            │
                                            ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                         RENDERIZACIÓN CONDICIONAL                       │
│  ┌───────────────────────────────────────────────────────────────────┐ │
│  │  sidebarMode = 'push'   → <SidebarPush isOpen={isOpen}>          │ │
│  │  sidebarMode = 'overlay'→ <SidebarOverlay isOpen={isOpen}>       │ │
│  │  sidebarMode = 'icon'   → <SidebarIcon isOpen={isOpen}           │ │
│  │                              isExpanded={isExpanded}>             │ │
│  │  sidebarMode = 'none'   → <SidebarNone />                        │ │
│  └───────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────┘
                                            │
                                            ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                           COMPONENTES ESPECÍFICOS                       │
│  ┌───────────────────────────────────────────────────────────────────┐ │
│  │  Cada componente recibe props del hook y las usa para            │ │
│  │  determinar su comportamiento visual y de interacción.           │ │
│  └───────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────┘
```

### Diagrama de Estructura de Archivos

La estructura principal de directorios es la siguiente:

```
packages/ui/src/layout/
├── 📁 AppLayout/                       # Orquestador, contexto, tipos y resolución de modo
├── 📁 Topbar/                          # Barra superior y controles de apertura
├── 📁 Content/                         # Contenedor de contenido
├── 📁 Footer/                          # Pie de página
├── 📁 Sidebar/                         # Sidebar único + submodos visuales (modes/)
├── 📁 hooks/
│   ├── 📄 useSidebar.ts               # Hook de estado y acciones de sidebar
│   └── 📄 useSidebarFloating.ts       # Hover delays y soporte de expansión temporal
├── 📁 diagnostics/                     # Eventos de diagnóstico de modos inválidos/legacy
├── 📄 index.ts                         # Exports públicos
```

### 🔧 **Componentes del Sistema**

| Capa | Responsabilidad | Ejemplo |
|------|-----------------|---------|
| **`useSidebar`** | Lógica de estado, apertura/cierre y estado visual derivado | `const { sidebarOpen, toggleSidebar, isVisuallyOpen } = useSidebar()` |
| **`Sidebar`** | Componente único que adapta comportamiento por modo efectivo (`push/overlay/icon/none`) | `<Sidebar collapsible />` |
| **`resolveSidebarMode`** | Normaliza modo solicitado y aplica remap responsive (`push/icon` -> `overlay` en tablet/mobile) | `resolveSidebarMode({ requestedMode, breakpoint })` |
| **`AppLayout`** | Orquestador que une todo y expone API simple al usuario | `<AppLayout sidebarMode="push">` |

---

## 🧩 **Modos de Sidebar Soportados**

| Modo | Nombre Técnico | Descripción | Caso de Uso |
|------|----------------|-------------|-------------|
| **1** | `none` | Sin sidebar | Landing pages, sitios públicos |
| **2** | `push` | Sidebar desplaza el contenido | Dashboards, apps de productividad (Jira, Asana) |
| **3** | `overlay` | Sidebar flotante sobre contenido | Mobile, paneles contextuales (ChatGPT, Notion móvil) |
| **4** | `icon` | Sidebar colapsado a íconos con expansión hover | Editores (VS Code, Figma) |
> Nota: `dropdown` se planifica en un feature independiente y queda fuera de alcance en la iteración 018.

---

## 🎯 **Feature 019: Mejoras UX Críticas del Sidebar Modo Overlay**

### Estado Visual Derivado: `isVisuallyOpen`

A partir de Feature 019, el sistema introduce un **estado visual consolidado** que determina si el sidebar está visualmente presente (abierto o expandido):

```typescript
isVisuallyOpen = sidebarOpen || (sidebarMode === 'icon' && sidebarExpanded)
```

Este estado derivado se utiliza para lógica contextual de cierre y visibilidad de controles en modos push/overlay. En desktop `icon`, Topbar no muestra botón de apertura y el control vive dentro de Sidebar.

### Functional Requirements Implementados

| FR | Descripción | Componente Afectado |
|----|-------------|---------------------|
| **FR-001** | Apertura explícita por clic en ☰ | `Topbar.tsx`, `useSidebar.ts` |
| **FR-003** | Visibilidad de ☰ sincronizada con `isVisuallyOpen` | `Topbar.tsx` |
| **FR-004** | Cierre contextual por Escape (verifica `isVisuallyOpen`) | `Sidebar.tsx`, `AppLayout.tsx` |
| **FR-005** | Cierre por clic en backdrop | `Sidebar.tsx` |
| **FR-006** | Backdrop solo con `sidebarOpen` (NO con hover/floating) | `Sidebar.tsx` |
| **FR-007** | Floating/hover deshabilitado en overlay (solo en icon) | `useSidebarFloating.ts`, `Sidebar.tsx` |
| **FR-008** | Cierre consistente por ✕, Escape, backdrop | `Sidebar.tsx` |
| **FR-009** | Cierre automático en navegación (overlay only) | `Layout.tsx` (demo), implementación del consumidor |
| **FR-010** | Limpieza de estados al cerrar (`sidebarOpen`, `sidebarExpanded`, `isFloating`) | `useSidebar.ts` |

### Cambios en Modo Overlay

#### Antes (Feature 018)
- Hover en ☰ o zona lateral podía abrir el sidebar temporalmente
- Backdrop aparecía con cualquier expansión (`isFloating` o `sidebarOpen`)
- Comportamiento inconsistente entre apertura explícita y temporal

#### Después (Feature 019)
- **Apertura solo por clic explícito**: Hover NO activa el sidebar en overlay
- **Backdrop exclusivo para apertura explícita**: `showBackdrop = effectiveMode === 'overlay' && sidebarOpen`
- **Floating detector NO se renderiza**: En overlay mode, el elemento `.ui-sidebar__floating-detector` no existe en el DOM
- **Cierre unificado**: ✕, Escape, backdrop, y navegación funcionan consistentemente
- **Accesibilidad mejorada**: `role="dialog" aria-modal="true"` cuando overlay está abierto, backdrop con `aria-hidden="true"`

### Tabla de Soporte de Context Close

| Modo | Desktop | Tablet | Mobile | Backdrop | Escape Key | Close Button |
|------|---------|--------|--------|----------|------------|--------------|
| `overlay` | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| `push` | ❌ | ✅ (→overlay) | ✅ (→overlay) | ✅* | ✅* | ✅ |
| `icon` | ❌ | ✅ (→overlay) | ✅ (→overlay) | ✅* | ✅* | ✅ |
| `none` | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |

*Cuando el modo efectivo es `overlay`.

> **Nota**: En tablet y mobile (`<1024px`), los modos `push` e `icon` se convierten automáticamente a `overlay` y heredan su comportamiento de context close.

---

## 🧠 **Hook `useSidebar` (Lógica Compartida)**

El hook centraliza toda la lógica de estado e interacción, permitiendo que cada componente específico se enfoque solo en la presentación.

### API del Hook

```tsx
interface UseSidebarReturn {
  /** Estado actual (abierto/cerrado) */
  sidebarOpen: boolean;
  
  /** Para modo icon: expansión temporal por hover */
  sidebarExpanded: boolean;

  /** Estado visual derivado */
  isVisuallyOpen: boolean;
  
  /** Abre el sidebar permanentemente */
  openSidebar: () => void;
  
  /** Cierra el sidebar permanentemente */
  closeSidebar: () => void;

  /** Cierre contextual (overlay) */
  closeSidebarContextual: () => void;
  
  /** Alterna el estado */
  toggleSidebar: () => void;
  
  /** Ajusta expansión temporal (para modo icon) */
  setSidebarExpanded: (expanded: boolean) => void;
}
```

### Comportamiento por Modo

| Acción | `push` | `overlay` | `icon` | `none` |
|--------|--------|-----------|--------|--------|
| **openSidebar/closeSidebar** | ✅ | ✅ | ✅ | N/A |
| **setSidebarExpanded** | ❌ | ❌ | ✅ | N/A |
| **closeSidebarContextual (Escape/backdrop)** | ❌ | ✅ | ❌* | N/A |

*En icon solo aplica cuando el modo efectivo se convierte a `overlay` por breakpoint.

---

## 🧱 **Componentes Específicos**

Cada modo tiene su propio componente que implementa el comportamiento visual específico:

### 1. **SidebarNone**
```tsx
// Simplemente no renderiza nada
export const SidebarNone = () => null;
```

### 2. **SidebarPush**
```tsx
// Sidebar que desplaza el contenido
// Usa flexbox/grid para ajustar el layout
```

### 3. **SidebarOverlay**
```tsx
// Sidebar flotante con overlay oscuro
// Maneja clics fuera y tecla Escape
```

### 4. **SidebarIcon**
```tsx
// Sidebar compacto con íconos
// Se expande temporalmente por hover
```

## 🏢 **Componente `AppLayout` (API Pública)**

El componente principal que expone la funcionalidad al usuario final.

### Props

```tsx
interface AppLayoutProps {
  /** Modo de comportamiento del sidebar */
  sidebarMode?: 'none' | 'push' | 'overlay' | 'icon';
  
  /** Estado inicial (en icon inicia cerrado por contrato) */
  sidebarDefaultOpen?: boolean;
  
  /** Ancho expandido (CSS string o number en px) */
  sidebarWidth?: string | number;

  /** Ancho compacto para icon mode (CSS string o number en px) */
  sidebarMiniWidth?: string | number;

  /** Habilita o deshabilita sidebar en el layout */
  hasSider?: boolean;
  
  /** Sink opcional para diagnósticos de modo inválido/legacy */
  diagnosticSink?: DiagnosticSink;
  
  /** Contenido principal */
  children: React.ReactNode;
}
```

### Ejemplos de Uso

```tsx
// Dashboard con sidebar push
<AppLayout hasSider sidebarMode="push" sidebarDefaultOpen={true}>
  <Dashboard />
</AppLayout>

// Landing page sin sidebar
<AppLayout hasSider={false} sidebarMode="none">
  <LandingPage />
</AppLayout>

// App con overlay por modo + apertura inicial
<AppLayout hasSider sidebarMode="overlay" sidebarDefaultOpen={false}>
  <MainContent />
</AppLayout>

// Editor con modo icon
<AppLayout hasSider sidebarMode="icon" sidebarDefaultOpen={false}>
  <CodeEditor />
</AppLayout>

// Sitio sin sidebar
<AppLayout hasSider={false} sidebarMode="none">
  <PublicContent />
</AppLayout>
```

---

## 📱 **Comportamiento Responsive**

El sistema transforma automáticamente los modos según el viewport para optimizar la experiencia en diferentes dispositivos:

| Modo Original | Desktop (>=1024px) | Tablet (768-1023px) | Mobile (<768px) |
|---------------|-------------------|---------------------|-----------------|
| **none** | none | none | none |
| **push** | push | overlay | overlay |
| **overlay** | overlay | overlay | overlay |
| **icon** | icon | overlay | overlay |

---

## 🔧 **Extensibilidad: Añadir un Nuevo Modo**

Gracias a la arquitectura de componentes específicos, añadir un nuevo modo requiere solo 3 pasos:

1. **Crear el componente** `SidebarNuevoModo.tsx`
2. **Agregar el tipo** al union type `SidebarMode`
3. **Actualizar el switch** en `AppLayout`

```tsx
// Paso 1: Crear componente
export const SidebarNuevoModo = ({ children }) => {
  return (
    <aside className="ui-sidebar ui-sidebar--nuevo">
      {children}
    </aside>
  );
};

// Paso 2: Actualizar tipo
export type SidebarMode = 'none' | 'push' | 'overlay' | 'icon' | 'nuevo';

// Paso 3: Actualizar switch
const renderSidebar = () => {
  switch (sidebarMode) {
    case 'nuevo': return <SidebarNuevoModo>...</SidebarNuevoModo>;
    // ... otros modos
  }
};
```

---

## ✅ **Beneficios de la Arquitectura**

| Aspecto | Beneficio |
|---------|-----------|
| **Separación de responsabilidades** | Lógica en hook, presentación en componentes específicos |
| **Mantenibilidad** | Cada modo aislado, cambios no afectan a otros |
| **Testeabilidad** | Hook y componentes se prueban independientemente |
| **Extensibilidad** | Nuevos modos requieren mínimo esfuerzo |
| **IA-friendly** | Código claro y estructurado, fácil de analizar por agentes |
| **Performance** | Solo se renderiza el componente del modo activo |

---

