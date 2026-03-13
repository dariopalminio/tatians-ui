## 1. Infraestructura y fundamentos

- [ ] 1.1 Verificar que `openspec/changes/baseline/proposal.md` describe correctamente las 17 capacidades identificadas por ingeniería inversa
- [ ] 1.2 Verificar que `openspec/changes/baseline/design.md` documenta las decisiones de arquitectura de la librería
- [ ] 1.3 Confirmar que la estructura de specs en `openspec/changes/baseline/specs/` sigue el formato OpenSpec (ADDED Requirements, ### Requirement, #### Scenario)

## 2. Specs de fundamentos del sistema

- [ ] 2.1 Revisar `specs/project-structure/spec.md`: validar que cubre monorepo, convenciones de commits/ramas, estructura de componentes, bundle tsup y suites de tests
- [ ] 2.2 Revisar `specs/design-tokens/spec.md`: validar cobertura de dos niveles (primitivos + semánticos), paletas, espaciado, layout y tipografía
- [ ] 2.3 Revisar `specs/theming-system/spec.md`: validar ThemeProvider, useTheme, themeScript, persistencia localStorage y prevención de FOUC

## 3. Specs de componentes de entrada

- [ ] 3.1 Revisar `specs/button/spec.md`: validar props color, size, radius, appearance, isDisabled, isIconOnly, testId y accesibilidad por teclado
- [ ] 3.2 Revisar `specs/input/spec.md`: validar forwardRef, variantes, iconos, toggle password, isLoading, isInvalid y testId
- [ ] 3.3 Revisar `specs/checkbox/spec.md`: validar Checkbox aislado y en grupo, isDisabled, lineThrough y contexto CheckboxGroup
- [ ] 3.4 Revisar `specs/select/spec.md`: validar selección simple/múltiple, API controlada, SelectItem/Section, reconciliación, navegación por teclado y ARIA

## 4. Specs de componentes de feedback y contenido

- [ ] 4.1 Revisar `specs/modal/spec.md`: validar portal, focus trap, cierre por Escape/backdrop, size/placement/scrollBehavior/backdrop, sub-componentes y useDisclosure
- [ ] 4.2 Revisar `specs/alert/spec.md`: validar role="alert", colores, variantes, icono automático, onClose y isClosable
- [ ] 4.3 Revisar `specs/card/spec.md`: validar isPressable, estados interactivos, isDisabled, isBlurred y sub-componentes
- [ ] 4.4 Revisar `specs/skeleton/spec.md`: validar animación placeholder, isLoaded, className/style y testId
- [ ] 4.5 Revisar `specs/code/spec.md`: validar modo inline, modo block con filename, radius y testId

## 5. Specs de navegación y estructura

- [ ] 5.1 Revisar `specs/link/spec.md`: validar polimorfismo con prop as, isExternal, showAnchorIcon, isBlock, isDisabled, color/size/underline
- [ ] 5.2 Revisar `specs/divider/spec.md`: validar orientación, polimorfismo y role="separator"
- [ ] 5.3 Revisar `specs/menu/spec.md`: validar items jerárquicos, tres modos, selectedKeys, openKeys, collapsed y navegación por teclado
- [ ] 5.4 Revisar `specs/icons/spec.md`: validar SVG inline, currentColor, dimensiones configurables y catálogo de iconos exportados

## 6. Spec del sistema de layout

- [ ] 6.1 Revisar `specs/layout-system/spec.md`: validar AppLayout, cuatro modos de sidebar (push/overlay/icon/none), breakpoints, hover-floating, focus trap en drawer, animaciones, Topbar sticky y transparente→sólido, Content con padding, Footer y overrides de dimensiones

## 7. Archivado y cierre del cambio baseline

- [ ] 7.1 Ejecutar `openspec status --change "baseline"` y confirmar que todos los artefactos están en estado `done`
- [ ] 7.2 Archivar el cambio ejecutando `/opsx:archive` para mover los specs a `openspec/specs/` y el cambio a `openspec/archive/`
- [ ] 7.3 Verificar que los 17 directorios de specs existen en `openspec/specs/` tras el archivado
- [ ] 7.4 Verificar la Lista de Definition of Done: specs OpenSpec cubren todos los comportamientos implementados, los escenarios son verificables, no se modificó código fuente
