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
      "@db": path.resolve(__dirname, "./src/services"),
      "@hook": path.resolve(__dirname, "./src/hooks"),
      "@unit": path.resolve(__dirname, "./src/unitHelper"),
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
    // Look for files ending in .test. or .spec. with any of your extensions.
    include: ["src/**/*.{test,spec}.{js,jsx,ts,tsx}"],
    // setupFiles: ['/src/unitHelper/setupTests.js'], 
    setupFiles: [path.resolve(__dirname, './src/unitHelper/setupTests.js')],

    deps: {
      interopDefault: true,
    },
    // Coverage settings
    coverage: {
      enabled: true, // Switched to true to align with your goal of finding coverage
      provider: "v8",
      // Output coverage reports in console text, HTML for browsing, and JSON for tooling
      reporter: ["text", "html", "json"],

      // Files to include in the coverage calculation
      // NOTE: This 'include' targets source files for coverage reporting, not test files.
      include: ["src/**/*.{js,jsx,ts,tsx}"],
      // Files to explicitly exclude from coverage
      exclude: [
        "**/node_modules/**",
        "**/dist/**",
        "**/coverage/**",
        "src/main.jsx", // Entry point usually excluded
        "src/codeChecks/setupTests.js", // Setup files usually excluded
        "**/*.d.ts", // TypeScript declaration files
        "**/*.stories.{js,jsx,ts,tsx}", // Storybook files often excluded
      ],
    },
  },

  // Optional: Add other general server or build configurations here as needed.
  // For example, if your deploy path requires a base:
  // base: '/lms-pot-public/',
});
