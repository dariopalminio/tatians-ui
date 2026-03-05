# Phase 0 Research - Menu Sidebar Integration

## Decision 1: Implementar Menu como componente React controlado/no controlado en `packages/ui/src/components/Menu`
- Decision: El componente `Menu` se implementa como componente interactivo con API controlada (`selectedKeys`, `openKeys`) y no controlada (`defaultSelectedKeys`, `defaultOpenKeys`), priorizando props controladas cuando ambas coexistan.
- Rationale: Sigue los patrones ya usados en la libreria (`Sidebar`, `CheckboxGroup`) y evita inconsistencias SSR/hydration en Next.js al delegar estado al consumidor cuando se requiere.
- Alternatives considered: Solo modo controlado (rechazado por menor DX para casos simples); solo modo no controlado (rechazado por baja integrabilidad con routing y estado global).

## Decision 2: Semantica accesible de navegacion (`nav/ul/li/a|button`) en lugar de patron ARIA `menu`
- Decision: Usar `nav`, listas y elementos interactivos semanticos con `aria-expanded`, `aria-current` y `aria-controls`.
- Rationale: Para sidebar de navegacion de aplicacion/documentacion, este patron es mas compatible con lectores de pantalla y expectativas web estandar que `role="menu"` estricto.
- Alternatives considered: `role="menu"`/`menuitem` (rechazado por semantica orientada a menus de aplicacion y mayor complejidad de interaccion); soporte dual por prop (rechazado para MVP por complejidad y riesgo de contratos ambiguos).

## Decision 3: Alcance de `mode` limitado a `inline` en feature 020
- Decision: Implementar unicamente `mode="inline"` en la feature actual; `vertical` y `horizontal` quedan fuera de alcance y pasan a backlog.
- Rationale: El objetivo inmediato es integracion con Sidebar actual en demo app; ampliar modos aumenta superficie de testing y retrasa entrega de valor.
- Alternatives considered: Incluir `vertical` (rechazado por alcance); incluir `vertical+horizontal` (rechazado por riesgo alto para el MVP).

## Decision 4: Estrategia de navegacion mixta (`href` + programatica por eventos)
- Decision: Si item incluye `href`, renderizar `<a href>`; ademas emitir eventos de seleccion con metadata (`key`, `keyPath`, `href`) para navegacion programatica por consumidor.
- Rationale: Mantiene desacoplamiento de router especifico (React Router/Next.js) y habilita integraciones enterprise.
- Alternatives considered: Acoplar a `next/link` (rechazado por dependencia framework-specific); acoplar a `react-router` (rechazado por no universalidad).

## Decision 5: Regla de claves duplicadas
- Decision: Conservar primera ocurrencia por `key`, ignorar duplicados posteriores y emitir warning en entorno development.
- Rationale: Evita fallbacks impredecibles en runtime y permite continuidad funcional sin hard-fail en produccion.
- Alternatives considered: Throw y abortar render (rechazado por impacto UX severo); renombrado automatico de claves (rechazado por opacidad y trazabilidad pobre).

## Decision 6: Estado `collapsed` del Sidebar
- Decision: En `collapsed`, solo se visualiza nivel raiz; submenu contextual abre/cierra con click o Enter; hover solo da feedback visual.
- Rationale: Es consistente entre desktop y teclado, evita estados involuntarios por hover y mejora testabilidad.
- Alternatives considered: Hover abre submenu en desktop (rechazado por inconsistencias entre puntero fino/grueso); solo click sin Enter (rechazado por accesibilidad).

## Decision 7: Testing strategy
- Decision: Cubrir con Vitest + React Testing Library + vitest-axe para unit/a11y y Playwright para flujo Sidebar demo.
- Rationale: Alinea con constitucion (tests obligatorios, a11y mandatory, E2E en workflows criticos).
- Alternatives considered: Solo unit tests (rechazado por falta de cobertura integracion); solo E2E (rechazado por baja localizacion de fallas).

## Decision 8: Rendimiento y SSR
- Decision: Evitar mediciones de layout en primer render, evitar dependencias de `window` durante render, y calcular estados derivados desde props/estructura serializable.
- Rationale: Reduce riesgo de hydration mismatch y respeta compatibilidad Next.js App Router.
- Alternatives considered: Medicion DOM para altura animada en primer render (rechazado por riesgo SSR); estado interno no serializable (rechazado por complejidad y debugging).
