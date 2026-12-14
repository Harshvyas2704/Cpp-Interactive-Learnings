import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Plugin } from "vite";
import { parsePlan } from "./parse-plan.ts";
import { renderPlan } from "./render-plan.ts";

const VIRTUAL_ID = "virtual:cpp-plan";
const RESOLVED_ID = `\0${VIRTUAL_ID}`;

/**
 * Exposes the parsed plan as `import plan from "virtual:cpp-plan"`.
 * Parsing and highlighting happen in Node at dev/build time; the browser
 * only receives the finished data. Editing the .md triggers a full reload in dev.
 */
export function cppPlanPlugin(planPath: string): Plugin {
  const absPath = path.resolve(planPath);
  return {
    name: "cpp-plan",
    resolveId(id) {
      return id === VIRTUAL_ID ? RESOLVED_ID : undefined;
    },
    async load(id) {
      if (id !== RESOLVED_ID) return undefined;
      this.addWatchFile(absPath);
      const markdown = await readFile(absPath, "utf8");
      const plan = parsePlan(markdown); // throws -> dev overlay / failed build
      return `export default ${JSON.stringify(await renderPlan(plan))};`;
    },
    hotUpdate({ file }) {
      if (path.resolve(file) !== absPath) return undefined;
      const { moduleGraph, hot } = this.environment;
      const mod = moduleGraph.getModuleById(RESOLVED_ID);
      if (mod) moduleGraph.invalidateModule(mod);
      hot.send({ type: "full-reload" });
      return [];
    },
  };
}
