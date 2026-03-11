# Research: Card Component for UI Library

## Decision: Implementar Card como composicion de componentes (`Card`, `CardHeader`, `CardBody`, `CardFooter`)
- Rationale: El spec exige slots claros y consumo por API publica (FR-001, FR-002, FR-003). El patron actual del repo exporta subcomponentes desde el mismo modulo para ergonomia.
- Alternatives considered: Componente monolitico con props `header/body/footer` (menos flexible para contenido arbitrario); children con parsing por tipo (mas complejo y fragil).

## Decision: Estado interactivo con atributos `data-*` gestionados en React + semantica accesible
- Rationale: FR-008 requiere exponer explicitamente `data-hover`, `data-focus`, `data-focus-visible`, `data-disabled` y `data-pressed` en el elemento base. Se modelan con estado interno de interaccion y handlers de mouse/teclado/foco.
- Alternatives considered: Solo pseudo-clases CSS sin atributos de estado (incumple FR-008); dependencia externa de press interactions (viola ZED).

## Decision: `isPressable` usa `role="button"`, `tabIndex`, `Enter/Space` y `onPress`
- Rationale: Alinea UX clickable-card con WCAG 2.1 AA y permite activacion por teclado sin requerir `<button>` como wrapper para layouts complejos.
- Alternatives considered: Render condicional como `<button>` (riesgo de restricciones con contenido bloque y estilos); soporte solo click mouse (no accesible).

## Decision: Blur visual via modificadores CSS BEM y tokenizacion semantica
- Rationale: `isBlurred` y `isFooterBlurred` se implementan como clases/modificadores (`ui-card--blurred`, `ui-card__footer--blurred`) y CSS variables del sistema existente (`--ui-*`), cumpliendo arquitectura de tokens.
- Alternatives considered: Inline styles con valores hardcoded (incumple constitucion); filtros por JS runtime (innecesario).

## Decision: Migracion de demo sustituyendo importaciones locales de `./Card`
- Rationale: Se detectaron 3 consumidores activos (`AISection.tsx`, `ComponentShowcase.tsx`, `PrinciplesSection.tsx`). Migrar estos puntos garantiza FR-009 con impacto acotado.
- Alternatives considered: Mantener wrapper local en demo (duplica implementacion y rompe objetivo de centralizacion).

## Decision: Contrato funcional en OpenAPI orientado a interacciones de UI
- Rationale: El repositorio ya usa contratos OpenAPI para comportamientos de UI (ej. sidebar). Se modelaran acciones `render`, `press`, `state transition` para alinear implementacion y pruebas.
- Alternatives considered: Solo contrato de tipos TypeScript (util pero menos expresivo para transiciones de estado y escenarios de interaccion).
