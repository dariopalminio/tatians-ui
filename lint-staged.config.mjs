// Lo que no cubre la configuración de cada paquete (packages/ui y apps/react-demo).
// La spec viva se comprueba entera: sus reglas relacionan unas features con otras.
export default {
  'specs/features/**/*.feature': () => 'node tools/check-living-spec.mjs',
};