# Feature Specification: Modos de Sidebar en Layout - Push + None

**Feature Branch**: `016-sidebar-push-none`
**Created**: 2026-03-02
**Status**: Draft
**Input**: Implementación inicial de modos de sidebar, comenzando con los casos más comunes: `push` (desplazamiento) y `none` (sin sidebar).

---

## 🎯 **Visión General**

Implementar los modos `push` y `none` para el sistema de Layout, estableciendo la base sobre la cual se construirán posteriormente los modos `overlay` e `icon`. Esta primera fase refactoriza el sistema actual eliminando el concepto `sidebarFloatingPinned` y estableciendo una API limpia y extensible.

---

## 📋 **Definición de Modos (Primera Fase)**

| Modo | Nombre Técnico | Descripción | Casos de Uso |
|------|----------------|-------------|--------------|
| **1** | `push` | Sidebar desplaza el contenido principal | Dashboards administrativos, apps de productividad (Jira, Asana) |
| **2** | `none` | Sin sidebar | Landing pages, sitios públicos, apps con navegación solo en topbar |

*Los modos `overlay` e `icon` serán implementados en fases posteriores.*

---

## 🧩 **Comportamiento Esperado**

### **Modo `push` (Desplazamiento)**
```tsx
<Layout sidebarMode="push">
```

**Apertura:**
- ✅ Al hacer clic en botón ☰ (topbar izquierdo)
- ✅ Sidebar se expande y **desplaza contenido principal** hacia la derecha
- ✅ Transición fluida, sin superposición
- ✅ Contenido principal se reajusta dinámicamente ocupando el espacio restante

**Cierre:**
- ✅ Botón ✕ dentro del sidebar (esquina superior izquierda)
- ✅ Al cerrar, sidebar ocupa ancho 0
- ✅ Contenido principal recupera ancho completo
- ✅ Botón ☰ reaparece en topbar

**Consideraciones:**
- Ancho del sidebar configurable vía token (default: 280px)
- El contenido principal debe usar `flex: 1` o `calc(100% - {sidebar-width})`
- El botón ☰ debe alternar entre visible/oculto según estado

---

### **Modo `none` (Sin Sidebar)**
```tsx
<Layout sidebarMode="none">
```

- ❌ Sidebar no se renderiza (ni siquiera oculto)
- ❌ Botón ☰ no se muestra en topbar
- ✅ Contenido principal ocupa 100% ancho disponible
- ✅ Navegación exclusiva por topbar/menús desplegables
- ✅ El layout ignora cualquier prop relacionada con sidebar

---

## 🔄 **Matriz de Interacciones**

| Interacción | `push` | `none` |
|-------------|--------|--------|
| **Clic en ☰** | Abre sidebar | N/A |
| **Botón ✕ en sidebar** | Cierra sidebar | N/A |
| **Botón ☰ visible** | ✅ Sí | ❌ No |
| **Sidebar renderizado** | ✅ Sí | ❌ No |

---

## 🧠 **API Propuesta**

```tsx
interface LayoutProps {
  /** Modo de comportamiento del sidebar */
  sidebarMode?: 'push' | 'none';
  
  /** Estado inicial (abierto/cerrado) - solo aplica si sidebarMode='push' */
  defaultSidebarOpen?: boolean;
  
  /** Control externo del estado - solo aplica si sidebarMode='push' */
  sidebarOpen?: boolean;
  onSidebarOpenChange?: (open: boolean) => void;
  
  /** Ancho del sidebar en modo push (default: 280px) */
  sidebarWidth?: number;
}
```

### **Ejemplos de Uso**

```tsx
// Dashboard con sidebar push
<Layout sidebarMode="push" defaultSidebarOpen={true}>
  <App />
</Layout>

// Landing page sin sidebar
<Layout sidebarMode="none">
  <PublicPage />
</Layout>

// Dashboard con control externo
<Layout 
  sidebarMode="push"
  sidebarOpen={isOpen}
  onSidebarOpenChange={setIsOpen}
  sidebarWidth={320}
>
  <App />
</Layout>
```

---

## 📱 **Comportamiento Responsive**

| Breakpoint | `push` | `none` |
|------------|--------|--------|
| **Desktop (>1024px)** | push normal | none |
| **Tablet (768-1024px)** | push normal* | none |
| **Mobile (<768px)** | push normal* | none |

*En futuras fases, el modo `push` podría convertirse automáticamente a `overlay` en móvil. Por ahora, se mantiene el comportamiento push en todos los tamaños.

---

## 🔧 **Tareas de Implementación**

### **Fase 1: Estructura Base y Refactor**
- [ ] Eliminar `sidebarFloatingPinned` y cualquier test asociado
- [ ] Crear tipo `SidebarMode = 'push' | 'none'` (extensible para futuros modos)
- [ ] Actualizar `LayoutContext` para manejar el nuevo estado
- [ ] Migrar ejemplos en Storybook/demo a usar `sidebarMode`

### **Fase 2: Modo `push`**
- [ ] Implementar desplazamiento de contenido mediante CSS (`flex` o `grid`)
- [ ] Crear botón ☰ en topbar (condicional a modo `push`)
- [ ] Crear botón ✕ dentro del sidebar (esquina superior izquierda)
- [ ] Implementar lógica de apertura/cierre controlada y no-controlada
- [ ] Añadir prop `sidebarWidth` configurable
- [ ] Transiciones suaves entre estados

### **Fase 3: Modo `none`**
- [ ] Condicionalmente no renderizar sidebar
- [ ] Ocultar botón ☰ en topbar
- [ ] Asegurar que contenido principal ocupa 100%

### **Fase 4: Testing y Documentación**
- [ ] Tests unitarios para ambos modos (>80% cobertura)
- [ ] Actualizar Storybook con ejemplos de `push` y `none`
- [ ] Actualizar demo app con selector de modo
- [ ] Documentar API y patrones de uso

---

## ✅ **Criterios de Aceptación**

### **Para modo `push`:**
- [ ] Al hacer clic en ☰, sidebar se abre y contenido se desplaza
- [ ] Al hacer clic en ✕, sidebar se cierra y contenido recupera espacio
- [ ] El estado abierto/cerrado se puede controlar externamente
- [ ] `sidebarWidth` es respetado (default 280px)
- [ ] Transiciones suaves (CSS)
- [ ] Botón ☰ visible solo cuando sidebar está cerrado
- [ ] Botón ✕ visible solo cuando sidebar está abierto

### **Para modo `none`:**
- [ ] Sidebar no se renderiza (inspeccionar DOM)
- [ ] Botón ☰ no está presente en topbar
- [ ] Contenido principal ocupa 100% ancho

### **Generales:**
- [ ] 0 referencias a `sidebarFloatingPinned` en código base
- [ ] Tipos TypeScript estrictos sin `any`
- [ ] Tests unitarios pasan
- [ ] Build exitoso sin errores

---

## 🚫 **No-Alcance (Futuras Fases)**

| Funcionalidad | Futuro Spec |
|---------------|--------------|
| Modo `overlay` (flotante) | `017-sidebar-overlay` |
| Modo `icon` (compacto) | `018-sidebar-icon` |
| Hover preview | `017-sidebar-overlay` |
| Conversión responsive automática | `017-sidebar-overlay` |
| Tooltips en modo icon | `018-sidebar-icon` |

---

## 📊 **Comparativa con Sistema Anterior**

| Concepto Anterior | Nuevo Concepto | Estado |
|-------------------|----------------|--------|
| `persistent` | `push` | ✅ Implementado |
| `floating` | `overlay` | ⏱️ Futuro (spec 017) |
| `mini` | `icon` | ⏱️ Futuro (spec 018) |
| `none` | `none` | ✅ Implementado |
| `sidebarFloatingPinned` | `sidebarMode` | 🗑️ Eliminado |

---

## 📈 **Métricas de Éxito**

- **SC-001**: Usuarios pueden configurar layout con `sidebarMode="push"` o `sidebarMode="none"` mediante una única prop
- **SC-002**: 0 referencias a `sidebarFloatingPinned` en el código publicado
- **SC-003**: Todos los ejemplos en Storybook usan la nueva API
- **SC-004**: Tests unitarios con >80% cobertura para la lógica de modos

---

## 📝 **Guía de Migración para Usuarios**

### **Si usabas el sistema anterior:**

```diff
- <Layout persistent sidebarFloatingPinned={...}>
+ <Layout sidebarMode="push" sidebarOpen={...} onSidebarOpenChange={...}>
```

```diff
- <Layout noSidebar>
+ <Layout sidebarMode="none">
```

---

## 🎯 **Resumen**

| Modo | Estado | Tiempo estimado |
|------|--------|-----------------|
| `push` | ✅ A implementar | 3-4 días |
| `none` | ✅ A implementar | 1 día |
| **Total** | | **4-5 días** |

---

**¿Este spec reducido se ajusta a lo que necesitas para comenzar la implementación?**