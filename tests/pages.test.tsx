import { renderToString } from "react-dom/server";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";
import { AppRoutes } from "../src/App.tsx";
import { plan } from "../src/lib/plan.ts";

/** Smoke test: every page renders without throwing and shows its key parts. */
const render = (path: string) =>
  renderToString(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  ).replaceAll("<!-- -->", ""); // React's markers between adjacent text nodes

describe("pages render", () => {
  it("home", () => {
    const html = render("/");
    expect(html).toContain("0 / 21 topics done");
    expect(html).toContain("Start: How C++ runs");
    expect(html).toContain("Teach me a topic");
  });

  it.each(plan.topics.map((t) => [t.slug, t] as const))("topic %s", (slug, topic) => {
    const html = render(`/topics/${slug}`);
    expect(html).toContain(topic.title.replace("&", "&amp;"));
    expect(html).toContain("Exercise 3");
    expect(html).toContain("Mark topic done");
  });

  it("C++ pairs get a Compiler Explorer link, project snippets don't", () => {
    expect(render("/topics/how-cpp-runs")).toContain("Open in Compiler Explorer");
    const cmakeTopic = plan.topics.find((t) => t.id === "16");
    expect(cmakeTopic?.pairs[0]?.cpp.runnable).toBe(false);
  });

  it("progress", () => {
    const html = render("/progress");
    expect(html).toContain("Import and merge");
    expect(html).toContain("0 / 63");
  });

  it("unknown topic shows not found", () => {
    expect(render("/topics/nope")).toContain("Page not found");
  });
});
