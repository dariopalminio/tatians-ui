import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // ✅ Asegúrate que esto apunte correctamente
      //'@tatians-react-ui-lib/ui': path.resolve(__dirname, '../../packages/ui/src'),
      // O si usas el build:
      '@tatians-react-ui-lib/ui': path.resolve(__dirname, '../../packages/ui/dist'),
    },
  },
  css: {
    modules: {
      // ✅ Misma configuración que en Storybook
      localsConvention: 'camelCase',
      generateScopedName: '[name]__[local]__[hash:base64:5]',
    },
  },
})