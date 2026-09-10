---
alwaysApply: false
type: story
id: STORY-036
slug: STORY-036-toast-notificaciones-temporales
title: "Toast — notificaciones temporales de feedback"
status: READY-FOR-IMPLEMENT
substatus: DONE
parent: EPIC-002-fundation
created: 2026-06-11
updated: 2026-06-11
related:
  - EPIC-002-fundation
---
**FINVEST Score:** 4.15 / 5.0
**FINVEST Decisión:** APROBADA
---
[[EPIC-002-fundation]]

# 📖 Historia: Toast — notificaciones temporales de feedback

**Como** usuaria de una aplicación construida con Tatians UI  
**Quiero** recibir notificaciones temporales no bloqueantes con feedback semántico (éxito, error, info) que se cierran solas o que puedo cerrar manualmente  
**Para** enterarme del resultado de mis acciones sin interrumpir mi flujo de trabajo

## ✅ Criterios de aceptación

### Escenario principal – Toast de éxito que se auto-cierra
```gherkin
Dado que el usuario completó una acción correctamente
Cuando la aplicación dispara un Toast con variante "success", título y descripción
Entonces se muestra el Toast con su ícono de éxito y los textos provistos
  Y tras transcurrir el timeout configurado el Toast se cierra automáticamente
```

### Escenario alternativo – Toast de error persistente con cierre manual
```gherkin
Dado que se muestra un Toast con variante "error" y auto-dismiss desactivado
Cuando el usuario activa el botón de cerrar del Toast
Entonces el Toast desaparece de la pantalla
  Y el resto de Toasts apilados permanecen visibles
```

## ⚙️ Criterios no funcionales

* UX/Accesibilidad: el Toast usa `role="status"` y `aria-live="polite"` (o `role="alert"` / `aria-live="assertive"` para la variante "error"), de modo que los lectores de pantalla anuncian el mensaje; el botón de cerrar es accesible por teclado y tiene `aria-label`.
* UX/Accesibilidad: respeta `prefers-reduced-motion` desactivando las animaciones de entrada/salida cuando el usuario lo solicita.
* UX: la temporización de auto-dismiss se pausa al hacer hover o al recibir foco dentro del Toast, y se reanuda al salir.
* Estilo: todos los colores, espaciados, radios y sombras provienen de tokens semánticos `--ui-*` (sin valores hardcodeados); soporta tema claro y oscuro.

## 📎 Notas / contexto adicional

Alcance de esta historia (esencial):
- Variantes semánticas: `success`, `error`, `warning`, `info`, `default`, cada una con su color e ícono por defecto.
- Contenido: `title` y `description` opcionales; ícono por defecto según variante y overridable.
- Auto-dismiss con `timeout` configurable (en ms) y opción de desactivarlo para Toasts persistentes.
- Cierre manual mediante botón de cerrar (X) con `aria-label`.
- Feedback accesible vía `aria-live` (`polite`/`assertive` según severidad) y `role` (`status`/`alert`).
- `testId` y `data-testid` por defecto (patrón `ui-toast-{variant}`).

Fuera de scope (historias futuras):
- Sistema de provider/cola y API imperativa (`toast.success(...)`, `useToast`) para disparar Toasts globalmente.
- Posicionamiento/placement configurable del contenedor (top-right, bottom-center, etc.) y apilado/stacking con límites — historia hermana dependiente.
- Acción opcional embebida (botón de acción / undo) dentro del Toast.
- Barra de progreso visual del timeout y agrupación/colapso de múltiples Toasts.

Inspiración de diseño: componente Toast de HeroUI (variantes de color semánticas, timeout configurable, cierre manual, placement y stacking). Esta historia cubre el componente de presentación base; la orquestación global se aborda por separado para mantener INVEST/"Small".

Entregables de demostración (DoD): `apps/react-demo` (ToastDemo.tsx + ToastPage.tsx + Route en App.tsx + entrada en SidebarDemo.tsx), Storybook (`Toast.stories.tsx`), tests unitarios (Vitest + axe) y E2E (Playwright).
