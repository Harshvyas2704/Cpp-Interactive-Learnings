/// <reference types="vitest/config" />
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import { cppPlanPlugin } from "./scripts/vite-plugin-cpp-plan.ts";

const planPath = fileURLToPath(new URL("./CPP-Learning-Plan.md", import.meta.url));

export default defineConfig({
  plugins: [react(), tailwindcss(), cppPlanPlugin(planPath)],
  build: {
    // All 21 topics ship pre-highlighted in one bundle (~160 kB gzipped),
    // so topic-to-topic navigation never waits on the network.
    chunkSizeWarningLimit: 1600,
  },
  test: {
    include: ["tests/**/*.test.{ts,tsx}"],
  },
});
