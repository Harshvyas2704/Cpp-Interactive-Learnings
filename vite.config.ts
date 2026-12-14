/// <reference types="vitest/config" />
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import { cppPlanPlugin } from "./scripts/vite-plugin-cpp-plan.ts";

const planPath = fileURLToPath(new URL("./CPP-Learning-Plan.md", import.meta.url));

export default defineConfig({
  plugins: [react(), tailwindcss(), cppPlanPlugin(planPath)],
  test: {
    include: ["tests/**/*.test.ts"],
  },
});
