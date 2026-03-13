## Por qué

El proyecto **tatians-ui** tiene 28 features implementadas y documentadas en `.specify/specs/` (formato SpecKit), pero no cuenta con especificaciones en formato **OpenSpec**. Este cambio establece la documentación de línea base en OpenSpec mediante ingeniería inversa del código fuente, creando un inventario oficial de comportamientos, contratos de API y reglas de negocio de todas las capacidades ya implementadas. Sin esta base, no es posible usar los flujos `/opsx:propose → apply → archive` correctamente para las features futuras.

## Qué cambia

- Se crean archivos `openspec/specs/<name>/spec.md` para cada capacidad implementada en el repositorio.
- No se modifica ningún código fuente; es documentación retroactiva (retrofitting).
- Las especificaciones generadas servirán como contrato de referencia para cambios y revisiones futuras.

## Capacidades

### Nuevas capacidades

- `project-structure`: Estructura del monorepo Turborepo + pnpm, convenciones de ramas, commits y archivos, configuración de build (tsup), pipeline de testing.
- `design-tokens`: Sistema de dos niveles de tokens CSS (`--ui-palette-*` como primitivos, `--ui-*` como semánticos); archivos primitives.css, semantic-light.css, semantic-dark.css, spacing.css, layout.css, typography.css.
- `theming-system`: ThemeProvider, hook `useTheme()`, función `themeScript` SSR-safe, persistencia en localStorage, cambio de tema vía `data-theme` en `<html>`, prevención de FOUC.
- `button`: Componente Button stateless con 6 colores × 3 tamaños × 5 radios × 2 apariencias; modo icon-only; accesibilidad WCAG 2.1 AA.
- `input`: Componente Input con 5 variantes, 3 tamaños, 5 radios, tipos HTML, iconos izquierda/derecha, toggle de contraseña, estado loading, forwardRef.
- `checkbox`: Componente Checkbox con 3 tamaños, 6 colores, 5 radios, lineThrough; integración con contexto de CheckboxGroup.
- `checkbox-group`: CheckboxGroup como proveedor de contexto para múltiples Checkbox; value controlado y no controlado; orientación vertical/horizontal.
- `select`: Select con selección simple/múltiple, composición SelectItem + SelectSection, API controlada y no controlada, validación de keys duplicadas, reconciliación automática, navegación por teclado completa, ARIA listbox.
- `modal`: Modal con portal, focus trap, cierre por Escape/click-fuera, 5 tamaños, 3 placements, 2 scroll behaviors, 3 backdrops; sub-componentes ModalContent/Header/Body/Footer; hook `useDisclosure`.
- `alert`: Alert declarativo con 6 colores × 4 variantes, icono automático por semántica, callback onClose, accesibilidad `role="alert"`.
- `card`: Card con estados hover/focus/pressed, soporte `isPressable`, backdrop blur en card y footer; sub-componentes CardHeader/Body/Footer.
- `skeleton`: Skeleton placeholder animado con revelación de contenido cuando `isLoaded=true`.
- `code`: Componente Code dual-mode: inline (dentro de texto) y block (ventana estilo macOS con filename y código formateado).
- `link`: Link polimórfico con inyección de router via prop `as`, isExternal, isBlock, isDisabled, 6 colores, 3 tamaños, 5 modos de underline.
- `divider`: Divider semántico horizontal/vertical, polimorfo (prop `as`), `role="separator"`.
- `menu`: Menu jerárquico con 3 modos (inline, vertical, horizontal), items anidados, selectedKeys/openKeys controlados y no controlados, navegación por teclado, modo collapsed.
- `layout-system`: AppLayout (raíz), Sidebar (modos push/overlay/icon/none, hover-floating, colapsable), Topbar (sticky, transparente→sólido al scroll, hamburguesa auto en mobile), Content (padding semántico), Footer; contexto compartido `useLayoutContext`; breakpoints mobile/tablet/desktop.

### Capacidades modificadas

*(Ninguna — no existen especificaciones OpenSpec previas que se vayan a modificar.)*

## Impacto

- **Solo documentación**: se crean 17 archivos `openspec/specs/*/spec.md`.
- **Sin cambios de código**: `packages/ui`, `apps/demo` y `apps/storybook` permanecen intactos.
- **Dependencias**: ninguna nueva dependencia de runtime ni build.
- **Referencia cruzada**: cada spec se puede relacionar con los archivos de SpecKit en `.specify/specs/` para trazabilidad histórica.
