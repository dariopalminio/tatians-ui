/**
 * Inline script to prevent FOUC (Flash of Unstyled Content).
 *
 * Inject this string inside a `<script>` tag in the `<head>` of your HTML,
 * BEFORE any rendered content. It synchronously reads the user's saved
 * preference from localStorage or falls back to the OS color scheme,
 * then sets the `data-theme` attribute on `<html>`.
 *
 * @example
 * ```html
 * <!-- In your index.html or _document.tsx -->
 * <head>
 *   <script dangerouslySetInnerHTML={{ __html: themeScript }} />
 * </head>
 * ```
 *
 * @example
 * ```html
 * <!-- In plain HTML (Vite, etc.) -->
 * <script>{themeScript}</script>
 * ```
 */
export const themeScript = `(function(){try{var t=localStorage.getItem("ui-theme-preference");if(t==="dark"||t==="light"){document.documentElement.setAttribute("data-theme",t);return}}catch(e){}document.documentElement.setAttribute("data-theme",window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light")})();`;
