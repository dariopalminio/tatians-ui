import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@tatians-react-ui-lib/ui': path.resolve(__dirname, '../../packages/ui/src'),
      // AI-friendly copiable components — source of truth for CLI templates
      '@ui-button': path.resolve(__dirname, '../../packages/cli/src/templates/button'),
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