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
│  <AppLayout sidebarMode="push" defaultSidebarOpen={true}>                   │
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
│  │  - Gestiona estado (isOpen/isExpanded)                                 │ │
│  │  - Métodos: open/close/toggle/expandTemporarily/collapseTemporarily   │ │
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
│  │  │  - Muestra botón ☰ según modo                                   │ │ │
│  │  │  - onMenuClick → sidebar.toggle()                               │ │ │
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
│  │  │   Topbar     │    │   Content    │    │   Footer     │    │ SidebarBase  │  ││
│  │  │  (genérico)  │    │  (genérico)  │    │  (genérico)  │    │(estructura)  │  ││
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
│  │  │  • Push      │  │  • Overlay   │  │  • Hover     │  │    │                 ││
│  │  │  • 280px     │  │  • Escape    │  │  • Tooltips  │  │    │                 ││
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
│  │  │  • isOpen: boolean          ← abierto/cerrado                               │││
│  │  │  • isExpanded: boolean      ← expansión temporal (modo icon)                │││
│  │  │                                                                              │││
│  │  │  Métodos:                                                                   │││
│  │  │  • open() / close() / toggle()                                              │││
│  │  │  • expandTemporarily() / collapseTemporarily()                              │││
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
│  │   Clic en ☰     │────▶│  sidebar.toggle│────▶│  Actualiza      │        │
│  │  (Topbar)       │     │  (hook)        │     │  isOpen en hook │        │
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
│  │   Hover en      │────▶│  sidebar.expand │────▶│ isExpanded=true │        │
│  │  sidebar icon   │     │  Temporarily()  │     │                 │        │
│  └─────────────────┘     └─────────────────┘     └─────────────────┘        │
│                                                           │                   │
│                                                           ▼                   │
│  ┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐        │
│  │   Mouse out     │────▶│ sidebar.collapse│────▶│isExpanded=false │        │
│  │                 │     │  Temporarily()  │     │                 │        │
│  └─────────────────┘     └─────────────────┘     └─────────────────┘        │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                         RENDERIZACIÓN CONDICIONAL                           │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  isOpen? ──────┬──────▶ true ──────▶ Render sidebar según modo             │
│                │                                                            │
│                └──────▶ false ─────▶ No render sidebar                     │
│                                                                              │
│  Modo icon:                                                                  │
│  isExpanded? ──┬──────▶ true ──────▶ Render expandido temporalmente        │
│                │                                                            │
│                └──────▶ false ─────▶ Render compacto                        │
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
│  │  onMenuClick = sidebar.toggle                                     │ │
│  │  showMenuButton = sidebarMode !== 'none'                          │ │
│  │  menuOpen = sidebar.isOpen                                        │ │
│  └───────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────┘
                                            │
                                            ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                           useSidebar HOOK                               │
│  ┌───────────────────────────────────────────────────────────────────┐ │
│  │  Estado interno: isOpen, isExpanded                               │ │
│  │  Métodos: open, close, toggle, expand, collapse                  │ │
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
├── 📁 AppLayout                         # Orquestador principal
├── 📁 Topbar                           # Componente de barra superior
├── 📁 Content                          # Contenedor de contenido
├── 📁 Footer                            # Pie de página
├── 📁 SidebarBase                    # Estructura común
├── 📁 SidebarPush                     # Modo push
├── 📁 SidebarOverlay                   # Modo overlay
├── 📁 SidebarIcon                      # Modo icon
├── 📁 SidebarNone                     # Modo none
├── 📁 hooks/
│   ├── 📄 useSidebar.ts                       # Hook de lógica central
│   └── 📄 useSidebarResize.ts                  # (opcional) para responsive
├── 📄 index.ts                                # Exports públicos
```

### 🔧 **Componentes del Sistema**

| Capa | Responsabilidad | Ejemplo |
|------|-----------------|---------|
| **`useSidebar`** | Lógica de estado, apertura/cierre, eventos globales (Escape, clicks fuera) | `const { isOpen, open, close, toggle } = useSidebar()` |
| **`SidebarBase`** | Estructura común a todos los sidebars (botón de cierre, contenedor) | `<SidebarBase mode="push" isOpen={isOpen}>` |
| **`Sidebar{Mode}`** | Implementación específica del modo (push, overlay, icon, none) | `<SidebarPush />`, `<SidebarOverlay />` |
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

Este estado derivado es utilizado por Topbar y otros componentes para sincronizar la visibilidad de controles (☰, ✕) de forma consistente en todos los modos.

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
| `push` | ❌ | ❌ | ✅ (→overlay) | ❌ | ❌ | ✅ |
| `icon` | ❌ | ❌ | ✅ (→overlay) | ❌ | ❌ | ✅ |
| `none` | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |

> **Nota**: En mobile (<1024px), los modos `push` e `icon` se convierten automáticamente a `overlay` y heredan su comportamiento de context close.

---

## 🧠 **Hook `useSidebar` (Lógica Compartida)**

El hook centraliza toda la lógica de estado e interacción, permitiendo que cada componente específico se enfoque solo en la presentación.

### API del Hook

```tsx
interface UseSidebarReturn {
  /** Estado actual (abierto/cerrado) */
  isOpen: boolean;
  
  /** Para modo icon: expansión temporal por hover */
  isExpanded: boolean;
  
  /** Abre el sidebar permanentemente */
  open: () => void;
  
  /** Cierra el sidebar permanentemente */
  close: () => void;
  
  /** Alterna el estado */
  toggle: () => void;
  
  /** Expande temporalmente (para modo icon) */
  expandTemporarily: () => void;
  
  /** Colapsa temporalmente (para modo icon) */
  collapseTemporarily: () => void;
}
```

### Comportamiento por Modo

| Método | `push` | `overlay` | `icon` | `none` |
|--------|--------|-----------|--------|--------|
| **open/close** | ✅ | ✅ | ✅ | N/A |
| **expandTemporarily** | ❌ | ❌ | ✅ | N/A |
| **Escape** | ❌ | ✅ | ❌ | N/A |
| **Clic fuera** | ❌ | ✅ | ❌ | N/A |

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
  
  /** Estado inicial (solo aplica en modos con sidebar) */
  defaultSidebarOpen?: boolean;
  
  /** Control externo del estado */
  sidebarOpen?: boolean;
  onSidebarOpenChange?: (open: boolean) => void;
  
  /** Ancho del sidebar (por defecto: 280px) */
  sidebarWidth?: number;
  
  /** Breakpoint para conversión responsive (por defecto: 768px) */
  responsiveBreakpoint?: number;
  
  /** Contenido principal */
  children: React.ReactNode;
}
```

### Ejemplos de Uso

```tsx
// Dashboard con sidebar push
<AppLayout sidebarMode="push" defaultSidebarOpen={true}>
  <Dashboard />
</AppLayout>

// Landing page sin sidebar
<AppLayout sidebarMode="none">
  <LandingPage />
</AppLayout>

// App con overlay controlado
<AppLayout
  sidebarMode="overlay"
  sidebarOpen={isOpen}
  onSidebarOpenChange={setIsOpen}
>
  <MainContent />
</AppLayout>

// Editor con modo icon
<AppLayout sidebarMode="icon">
  <CodeEditor />
</AppLayout>

// Sitio sin sidebar
<AppLayout sidebarMode="none">
  <PublicContent />
</AppLayout>
```

---

## 📱 **Comportamiento Responsive**

El sistema transforma automáticamente los modos según el viewport para optimizar la experiencia en diferentes dispositivos:

| Modo Original | Desktop (>1024px) | Tablet (768-1024px) | Mobile (<768px) |
|---------------|-------------------|---------------------|-----------------|
| **none** | none | none | none |
| **push** | push | push* | overlay |
| **overlay** | overlay | overlay | overlay |
| **icon** | icon | overlay | overlay |

*`push*` en tablet: comportamiento configurable según preferencia de contenido

---

## 🔧 **Extensibilidad: Añadir un Nuevo Modo**

Gracias a la arquitectura de componentes específicos, añadir un nuevo modo requiere solo 3 pasos:

1. **Crear el componente** `SidebarNuevoModo.tsx`
2. **Agregar el tipo** al union type `SidebarMode`
3. **Actualizar el switch** en `AppLayout`

```tsx
// Paso 1: Crear componente
export const SidebarNuevoModo = ({ sidebar, children }) => {
  return (
    <SidebarBase mode="nuevo" isOpen={sidebar.isOpen} onClose={sidebar.close}>
      {children}
    </SidebarBase>
  );
};

// Paso 2: Actualizar tipo
export type SidebarMode = 'none' | 'push' | 'overlay' | 'icon' | 'nuevo';

// Paso 3: Actualizar switch
const renderSidebar = () => {
  switch (sidebarMode) {
    case 'nuevo': return <SidebarNuevoModo sidebar={sidebar}>...</SidebarNuevoModo>;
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

