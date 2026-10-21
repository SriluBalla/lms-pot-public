/// <reference types="vitest/config" />
import react from "@vitejs/plugin-react";
import * as path from "path";
import { fileURLToPath } from "url";
import { defineConfig } from "vite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig({
  // Use the React plugin to handle JSX/TSX files
  plugins: [react()],

  // --- Path Alias Configuration ---
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "@hero": path.resolve(__dirname, "./src/components/Hero"),
      "@components": path.resolve(__dirname, "./src/components"),
      "@styles": path.resolve(__dirname, "./src/styles"),
      "@db": path.resolve(__dirname, "./src/db"),
      "@hook": path.resolve(__dirname, "./src/hooks"),
      "@pages": path.resolve(__dirname, "./src/pages"),
      "@courses": path.resolve(__dirname, "./src/pages/Courses"),
    },
  },
  // --------------------------------

  // --- Vitest Configuration ---
  test: {
    globals: true,
    pool: "forks",
    environment: "jsdom",
    // Prevent Vitest from throwing exit code 1 when suites are 0
    passWithNoTests: true,
    // Look for files ending in .test. or .spec. with any of your extensions
    include: ["src/**/*.{test,spec}.{js,jsx,ts,tsx}"],

    // If you retain a setup file for @testing-library/jest-dom matchers, point it here:
    // setupFiles: [path.resolve(__dirname, './src/setupTests.js')],

    deps: {
      interopDefault: true,
    },

    // Coverage settings
    coverage: {
      enabled: true,
      provider: "v8",
      // Output coverage reports in console text, HTML for browsing, and JSON for tooling
      reporter: ["text", "html", "json"],

      // Source files to measure
      include: ["src/**/*.{js,jsx,ts,tsx}"],
      // Files to explicitly exclude from coverage
      exclude: [
        "**/node_modules/**",
        "**/dist/**",
        "**/coverage/**",
        "src/main.jsx",
        "**/*.d.ts",
        "**/*.stories.{js,jsx,ts,tsx}",
      ],
    },
  },
});