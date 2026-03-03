// vite.config.ts
import { defineConfig } from "file:///D:/code/tatians-ui/node_modules/.pnpm/vite@4.5.0_@types+node@20.0.0/node_modules/vite/dist/node/index.js";
import react from "file:///D:/code/tatians-ui/node_modules/.pnpm/@vitejs+plugin-react@4.0.0_vite@4.5.0/node_modules/@vitejs/plugin-react/dist/index.mjs";
import path from "path";
var __vite_injected_original_dirname = "D:\\code\\tatians-ui\\apps\\demo";
var vite_config_default = defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@tatians-react-ui-lib/ui": path.resolve(__vite_injected_original_dirname, "../../packages/ui/src"),
      // AI-friendly copiable components — source of truth for CLI templates
      "@ui-button": path.resolve(__vite_injected_original_dirname, "../../packages/cli/src/templates/button")
    }
  },
  css: {
    modules: {
      // ✅ Misma configuración que en Storybook
      localsConvention: "camelCase",
      generateScopedName: "[name]__[local]__[hash:base64:5]"
    }
  }
});
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCJEOlxcXFxjb2RlXFxcXHRhdGlhbnMtdWlcXFxcYXBwc1xcXFxkZW1vXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ZpbGVuYW1lID0gXCJEOlxcXFxjb2RlXFxcXHRhdGlhbnMtdWlcXFxcYXBwc1xcXFxkZW1vXFxcXHZpdGUuY29uZmlnLnRzXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ltcG9ydF9tZXRhX3VybCA9IFwiZmlsZTovLy9EOi9jb2RlL3RhdGlhbnMtdWkvYXBwcy9kZW1vL3ZpdGUuY29uZmlnLnRzXCI7aW1wb3J0IHsgZGVmaW5lQ29uZmlnIH0gZnJvbSAndml0ZSdcclxuaW1wb3J0IHJlYWN0IGZyb20gJ0B2aXRlanMvcGx1Z2luLXJlYWN0J1xyXG5pbXBvcnQgcGF0aCBmcm9tICdwYXRoJ1xyXG5cclxuZXhwb3J0IGRlZmF1bHQgZGVmaW5lQ29uZmlnKHtcclxuICBwbHVnaW5zOiBbcmVhY3QoKV0sXHJcbiAgcmVzb2x2ZToge1xyXG4gICAgYWxpYXM6IHtcclxuICAgICAgJ0B0YXRpYW5zLXJlYWN0LXVpLWxpYi91aSc6IHBhdGgucmVzb2x2ZShfX2Rpcm5hbWUsICcuLi8uLi9wYWNrYWdlcy91aS9zcmMnKSxcclxuICAgICAgLy8gQUktZnJpZW5kbHkgY29waWFibGUgY29tcG9uZW50cyBcdTIwMTQgc291cmNlIG9mIHRydXRoIGZvciBDTEkgdGVtcGxhdGVzXHJcbiAgICAgICdAdWktYnV0dG9uJzogcGF0aC5yZXNvbHZlKF9fZGlybmFtZSwgJy4uLy4uL3BhY2thZ2VzL2NsaS9zcmMvdGVtcGxhdGVzL2J1dHRvbicpLFxyXG4gICAgfSxcclxuICB9LFxyXG4gIGNzczoge1xyXG4gICAgbW9kdWxlczoge1xyXG4gICAgICAvLyBcdTI3MDUgTWlzbWEgY29uZmlndXJhY2lcdTAwRjNuIHF1ZSBlbiBTdG9yeWJvb2tcclxuICAgICAgbG9jYWxzQ29udmVudGlvbjogJ2NhbWVsQ2FzZScsXHJcbiAgICAgIGdlbmVyYXRlU2NvcGVkTmFtZTogJ1tuYW1lXV9fW2xvY2FsXV9fW2hhc2g6YmFzZTY0OjVdJyxcclxuICAgIH0sXHJcbiAgfSxcclxufSkiXSwKICAibWFwcGluZ3MiOiAiO0FBQWdSLFNBQVMsb0JBQW9CO0FBQzdTLE9BQU8sV0FBVztBQUNsQixPQUFPLFVBQVU7QUFGakIsSUFBTSxtQ0FBbUM7QUFJekMsSUFBTyxzQkFBUSxhQUFhO0FBQUEsRUFDMUIsU0FBUyxDQUFDLE1BQU0sQ0FBQztBQUFBLEVBQ2pCLFNBQVM7QUFBQSxJQUNQLE9BQU87QUFBQSxNQUNMLDRCQUE0QixLQUFLLFFBQVEsa0NBQVcsdUJBQXVCO0FBQUE7QUFBQSxNQUUzRSxjQUFjLEtBQUssUUFBUSxrQ0FBVyx5Q0FBeUM7QUFBQSxJQUNqRjtBQUFBLEVBQ0Y7QUFBQSxFQUNBLEtBQUs7QUFBQSxJQUNILFNBQVM7QUFBQTtBQUFBLE1BRVAsa0JBQWtCO0FBQUEsTUFDbEIsb0JBQW9CO0FBQUEsSUFDdEI7QUFBQSxFQUNGO0FBQ0YsQ0FBQzsiLAogICJuYW1lcyI6IFtdCn0K
