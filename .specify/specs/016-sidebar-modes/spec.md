# Feature Specification: Modos de Sidebar en Layout

**Feature Branch**: `016-sidebar-modes`  
**Created**: 2026-03-02  
**Status**: Draft  
**Input**: User description: "Refactorizar el sistema actual de Layout y Sidebar hacia un sistema de modos `sidebarMode` con 4 valores: push (persistent), overlay (floating), icon (mini), none (none). Cada modo tiene comportamientos específicos de apertura/cierre, interacción y responsive. Eliminar `sidebarFloatingPinned` si quedan rastros (código legacy) y reemplazarlo por esta nueva configuración más flexible y semántica."
Los nombres persistent,  floating, mini, none deben ser reemplazado por push, overlay, icon, none respectivamente para alinearse con la nomenclatura estándar de la industria y evitar confusiones semánticas. El modo `push` es el equivalente al actual `persistent`, `overlay` al actual `floating`, `icon` al actual `mini`, y `none` se mantiene igual.
---

## 🎯 **Visión General**

Refactorizar el sistema actual basado en `sidebarFloatingPinned` y modos `persistent`, `floating`, `mini`, `icon`, hacia un sistema de modos `sidebarMode` con 4 valores semánticos que cubren los patrones de navegación más comunes en aplicaciones web modernas: push, overlay, icon, none.

---

## 📋 **Definición de Modos (Nomenclatura Estándar)**

| Modo | Nombre Técnico | Descripción | Casos de Uso |
|------|----------------|-------------|--------------|
| **1** | `push` | Sidebar desplaza el contenido principal | Dashboards administrativos, apps de productividad (Jira, Asana) |
| **2** | `overlay` | Sidebar flotante con overlay | Aplicaciones mobile-first, paneles contextuales (ChatGPT, Notion en móvil) |
| **3** | `icon` | Sidebar colapsado a íconos con expansión hover | Editores de código (VS Code), apps de diseño (Figma) |
| **4** | `none` | Sin sidebar | Landing pages, sitios públicos, apps con navegación solo en topbar |

---

## 🧩 **Comportamiento Esperado por Modo**

### **Modo `push` (Persistente)**
```tsx
<Layout sidebarMode="push">
```

**Apertura:**
- ✅ Al hacer clic en botón ☰ (topbar izquierdo)
- ✅ Sidebar se expande y **desplaza contenido principal** hacia la derecha
- ✅ Transición fluida, sin superposición
- ✅ Contenido principal se reajusta dinámicamente

**Cierre:**
- ✅ Botón ✕ dentro del sidebar (esquina superior izquierda)
- ✅ Al cerrar, sidebar ocupa ancho 0
- ✅ Contenido principal recupera ancho completo
- ✅ Botón ☰ reaparece en topbar

---

### **Modo `overlay` (Flotante)**
```tsx
<Layout sidebarMode="overlay">
```

**Apertura por clic:**
- ✅ Al hacer clic en botón ☰, sidebar se abre como capa flotante
- ✅ Se superpone al contenido principal SIN desplazarlo
- ✅ Aparece overlay semitransparente oscureciendo el fondo

**Apertura por hover (cuando cerrado):**
- ✅ Al pasar mouse cerca del borde izquierdo o botón ☰
- ✅ Sidebar flotante temporal MIENTRAS el mouse está en foco
- ✅ Se cierra al salir del foco (sin clic)

**Cierre:**
- ✅ Botón ✕ dentro del sidebar
- ✅ Clic fuera del sidebar (en overlay)
- ✅ Tecla Escape
- ✅ Al salir del foco (si fue abierto por hover)

---

### **Modo `icon` (Mini)**
```tsx
<Layout sidebarMode="icon">
```

**Estado cerrado:**
- ✅ Sidebar visible pero compacto (solo íconos, ancho ~60-80px)
- ✅ Botón ☰ en topbar (para expandir por clic si se desea)

**Expansión temporal (hover):**
- ✅ Al pasar mouse sobre sidebar compacto, se expande completamente
- ✅ Muestra íconos + etiquetas + opciones completas
- ✅ Expansión flotante (no push, superposición)
- ✅ Al salir del foco, vuelve a estado compacto

**Expansión permanente (clic):**
- ✅ Al hacer clic en botón ☰ del topbar
- ✅ Sidebar se expande permanentemente (modo `push` temporal)
- ✅ Botón ✕ dentro del sidebar para volver a compacto

**Touch devices:**
- ✅ Tap en sidebar compacto → expansión temporal
- ✅ Tap fuera → vuelve a compacto

---

### **Modo `none` (Sin Sidebar)**
```tsx
<Layout sidebarMode="none">
```

- ❌ Sidebar no se renderiza
- ❌ Botón ☰ oculto en topbar
- ✅ Contenido principal ocupa 100% ancho
- ✅ Navegación exclusiva por topbar/menús desplegables

---

## 🔄 **Matriz de Interacciones por Modo**

| Interacción | `push` | `overlay` | `icon` | `none` |
|-------------|--------|-----------|--------|--------|
| **Clic en ☰** | Abre push | Abre overlay | Expande permanente | N/A |
| **Hover en zona sidebar** | N/A | Abre temporal | Expande temporal | N/A |
| **Botón ✕ en sidebar** | Cierra | Cierra | Vuelve a compacto | N/A |
| **Clic fuera** | N/A | Cierra | N/A | N/A |
| **Escape** | N/A | Cierra | N/A | N/A |
| **Botón ☰ visible** | ✅ Sí | ✅ Sí | ✅ Sí | ❌ No |

---

## 📱 **Comportamiento Responsive**

| Breakpoint | `push` | `overlay` | `icon` | `none` |
|------------|--------|-----------|--------|--------|
| **Desktop (>1024px)** | push | overlay | icon | none |
| **Tablet (768-1024px)** | push* | overlay | overlay* | none |
| **Mobile (<768px)** | overlay | overlay | overlay | none |

**Notas:**
- `push*` en tablet: Opcional, depende del contenido
- `icon*` en tablet: Automáticamente se convierte en overlay para mejor UX táctil

---

## 🧠 **API Propuesta**

```tsx
interface LayoutProps {
  /** Modo de comportamiento del sidebar */
  sidebarMode?: 'push' | 'overlay' | 'icon' | 'none';
  
  /** Estado inicial (abierto/cerrado) */
  defaultSidebarOpen?: boolean;
  
  /** Control externo del estado */
  sidebarOpen?: boolean;
  onSidebarOpenChange?: (open: boolean) => void;
  
  /** Breakpoint para conversión responsive (default: 768px) */
  responsiveBreakpoint?: number;
}
```

---

## 📊 **Comparativa con Nomenclatura Anterior**

| Término Anterior | Término Nuevo | Equivalencia Semántica |
|------------------|---------------|------------------------|
| `persistent` | `push` | Más estándar en la industria |
| `floating` | `overlay` | Más preciso técnicamente |
| `mini` | `icon` | Describe mejor el estado visual |
| `none` | `none` | Se mantiene |

---

## ✅ **Criterios de Aceptación Adicionales**

### **Para modo `icon`:**
- [ ] Ancho compacto configurable vía token (default: 72px)
- [ ] Íconos centrados vertical/horizontalmente
- [ ] Tooltips en hover sobre íconos (cuando está compacto)
- [ ] Transiciones suaves entre estados

### **Para modo `overlay`:**
- [ ] Overlay con opacidad configurable (default: 0.5)
- [ ] Clic en overlay cierra sidebar
- [ ] Escape cierra sidebar (cuando está abierto por clic)

### **Para modo `push`:**
- [ ] Ancho del sidebar configurable (default: 280px)
- [ ] Contenido principal usa `flex: 1` o `calc(100% - ancho)`

### **Generales:**
- [ ] Persistencia de estado al cambiar modo dinámicamente
- [ ] Animaciones respetan `prefers-reduced-motion`
- [ ] ARIA attributes correctos según modo (`aria-expanded`, `aria-hidden`)

---

## 🔧 **Tareas de Implementación**

1. **Fase 1: Estructura Base**
   - [ ] Eliminar `sidebarFloatingPinned` y tests asociados
   - [ ] Crear tipo `SidebarMode = 'push' | 'overlay' | 'icon' | 'none'`
   - [ ] Actualizar `LayoutContext` con nuevo estado

2. **Fase 2: Modo `push`**
   - [ ] Implementar desplazamiento de contenido
   - [ ] Botones de apertura/cierre

3. **Fase 3: Modo `overlay`**
   - [ ] Implementar overlay semitransparente
   - [ ] Hover preview en zona izquierda
   - [ ] Cierre con Escape y clic fuera

4. **Fase 4: Modo `icon`**
   - [ ] Estado compacto con íconos
   - [ ] Expansión hover/tap
   - [ ] Tooltips

5. **Fase 5: Modo `none`**
   - [ ] Ocultar sidebar y botón ☰

6. **Fase 6: Responsive**
   - [ ] Breakpoints y conversiones automáticas
   - [ ] Tests en diferentes viewports

7. **Fase 7: Documentación**
   - [ ] Actualizar Storybook con ejemplos de cada modo
   - [ ] Guía de migración para usuarios

---

## 📈 **Métricas de Éxito**

- [ ] **SC-001**: 100% de los modos implementados según especificación
- [ ] **SC-002**: 0 referencias a `sidebarFloatingPinned` en código base
- [ ] **SC-003**: Todos los modos documentados con ejemplos interactivos
- [ ] **SC-004**: Tests unitarios >80% cobertura para lógica de modos

---


