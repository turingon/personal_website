// vite.config.js - Fixed version with your existing config
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    // This is crucial - it prevents multiple React instances
    dedupe: ["react", "react-dom", "react-router-dom"],
  },
  optimizeDeps: {
    // Force pre-bundling of React Router
    include: ["react-router-dom"],
  },
  build: {
    sourcemap: true, // generate sourcemaps for production builds
  },
  esbuild: {
    sourcemap: true, // make sure esbuild generates them
  },
});
