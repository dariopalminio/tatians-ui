# Prueba con lectores de pantalla

Comprueba que el Toast se anuncia de verdad (tarea 4.2). Los tests automáticos verifican el mecanismo, pero no que el lector hable.

**Estado: pendiente.** Ninguna combinación se ha probado todavía.

## Cómo probar

1. Ejecuta `pnpm --filter tatians-react-ui-lib-storybook dev` y abre <http://localhost:6006/?path=/story/components-toast--shown-by-an-action>.
2. Activa el lector de pantalla y pulsa "Show toast" con `variant="success"`.
3. Cambia `variant` a `error` en los controles y repite.
4. Anota lo que se oye. El resultado esperado es "Changes saved" y "Your profile is up to date.", sin "Close". Con `error`, el anuncio interrumpe la lectura en curso.

## Resultados

Usa "sí" o "no" en las columnas de anuncio. Una combinación sin probar se queda en "pendiente".

| Lector y navegador | Variante | Fecha | Versiones (sistema, lector, navegador) | Anuncia título y descripción | Omite "Close" | Estado |
|---|---|---|---|---|---|---|
| NVDA con Chrome | `success` | – | – | – | – | pendiente |
| NVDA con Chrome | `error` | – | – | – | – | pendiente |
| NVDA con Firefox | `success` | – | – | – | – | pendiente |
| NVDA con Firefox | `error` | – | – | – | – | pendiente |
| VoiceOver con Safari | `success` | – | – | – | – | pendiente |
| VoiceOver con Safari | `error` | – | – | – | – | pendiente |

Si alguna combinación no anuncia las variantes `polite`, el primer ajuste a probar es `ANNOUNCEMENT_DELAY_MS` (100 ms) en `packages/ui/src/components/Toast/Toast.tsx`.
