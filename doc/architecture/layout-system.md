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

### 🔧 **Componentes del Sistema**

| Capa | Responsabilidad | Ejemplo |
|------|-----------------|---------|
| **`useSidebar`** | Lógica de estado, apertura/cierre, eventos globales (Escape, clicks fuera) | `const { isOpen, open, close, toggle } = useSidebar()` |
| **`SidebarBase`** | Estructura común a todos los sidebars (botón de cierre, contenedor) | `<SidebarBase mode="push" isOpen={isOpen}>` |
| **`Sidebar{Mode}`** | Implementación específica del modo (push, overlay, icon, dropdown, none) | `<SidebarPush />`, `<SidebarOverlay />` |
| **`AppLayout`** | Orquestador que une todo y expone API simple al usuario | `<AppLayout sidebarMode="push">` |

---

## 🧩 **Modos de Sidebar Soportados**

| Modo | Nombre Técnico | Descripción | Caso de Uso |
|------|----------------|-------------|-------------|
| **1** | `none` | Sin sidebar | Landing pages, sitios públicos |
| **2** | `push` | Sidebar desplaza el contenido | Dashboards, apps de productividad (Jira, Asana) |
| **3** | `overlay` | Sidebar flotante sobre contenido | Mobile, paneles contextuales (ChatGPT, Notion móvil) |
| **4** | `icon` | Sidebar colapsado a íconos con expansión hover | Editores (VS Code, Figma) |
| **5** | `dropdown` | Menú desplegable desde topbar | Navegación simple, sitios con poco espacio |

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

| Método | `push` | `overlay` | `icon` | `dropdown` | `none` |
|--------|--------|-----------|--------|------------|--------|
| **open/close** | ✅ | ✅ | ✅ | ✅ | N/A |
| **expandTemporarily** | ❌ | ❌ | ✅ | ❌ | N/A |
| **Escape** | ❌ | ✅ | ❌ | ✅ | N/A |
| **Clic fuera** | ❌ | ✅ | ❌ | ✅ | N/A |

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

### 5. **SidebarDropdown**
```tsx
// Menú desplegable desde topbar
// Similar a overlay pero en posición top
```

---

## 🏢 **Componente `AppLayout` (API Pública)**

El componente principal que expone la funcionalidad al usuario final.

### Props

```tsx
interface AppLayoutProps {
  /** Modo de comportamiento del sidebar */
  sidebarMode?: 'none' | 'push' | 'overlay' | 'icon' | 'dropdown';
  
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

// Sitio con menú dropdown
<AppLayout sidebarMode="dropdown">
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
| **dropdown** | dropdown | dropdown | overlay |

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
export type SidebarMode = 'none' | 'push' | 'overlay' | 'icon' | 'dropdown' | 'nuevo';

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

