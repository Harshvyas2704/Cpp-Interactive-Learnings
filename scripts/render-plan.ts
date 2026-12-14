/**
 * Build-time rendering: markdown -> HTML (marked) and code -> highlighted
 * HTML (Shiki). Runs in Node, so neither library is shipped to the browser.
 */
import { Marked } from "marked";
import { createHighlighter, type Highlighter } from "shiki";
import { canOpenInGodbolt } from "../src/lib/godbolt.ts";
import type { Block, CodeLang, Plan } from "../src/lib/types.ts";
import type { RenderedBlock, RenderedCode, RenderedPlan } from "../src/lib/view-types.ts";

const THEMES = { light: "github-light", dark: "github-dark" } as const;
const SHIKI_LANG: Record<CodeLang, string> = {
  cpp: "cpp",
  js: "javascript",
  bash: "bash",
  cmake: "cmake",
  text: "text",
};

let highlighterPromise: Promise<Highlighter> | undefined;
function getHighlighter(): Promise<Highlighter> {
  highlighterPromise ??= createHighlighter({
    themes: Object.values(THEMES),
    langs: ["cpp", "javascript", "bash", "cmake"],
  });
  return highlighterPromise;
}

const marked = new Marked({ gfm: true, async: false });
const md = (s: string): string => marked.parse(s) as string;
const mdInline = (s: string): string => marked.parseInline(s) as string;

export async function renderPlan(plan: Plan): Promise<RenderedPlan> {
  const hl = await getHighlighter();

  const code = (lang: CodeLang, source: string): RenderedCode => ({
    lang,
    code: source,
    // defaultColor: false emits both theme colors as CSS variables;
    // index.css picks one with prefers-color-scheme.
    html: hl.codeToHtml(source, { lang: SHIKI_LANG[lang], themes: THEMES, defaultColor: false }),
    runnable: lang === "cpp" && canOpenInGodbolt(source),
  });

  const block = (b: Block): RenderedBlock =>
    b.kind === "text" ? { kind: "text", html: md(b.markdown) } : { kind: "code", code: code(b.lang, b.code) };

  return {
    title: plan.title,
    introHtml: md(plan.intro),
    phases: plan.phases.map(({ intro, ...p }) => ({ ...p, introHtml: md(intro) })),
    topics: plan.topics.map((t) => ({
      id: t.id,
      number: t.number,
      slug: t.slug,
      phaseId: t.phaseId,
      title: t.title,
      hours: t.hours,
      simpleHtml: md(t.simple),
      pairs: t.pairs.map((p) => ({
        ...(p.label === undefined ? {} : { label: p.label }),
        js: code("js", p.js),
        cpp: code("cpp", p.cpp),
      })),
      diffHtml: t.diff.map(mdInline),
      mistakesHtml: t.mistakes.map(mdInline),
      exercises: t.exercises.map((e) => ({
        number: e.number,
        questionHtml: md(e.question),
        ...(e.givenCode ? { givenCode: code(e.givenCode.lang, e.givenCode.code) } : {}),
        hintHtml: md(e.hint),
        solution: e.solution.map(block),
      })),
      quiz: t.quiz,
      tutorPrompt: code("text", t.tutorPrompt),
    })),
    ai: {
      rulesHtml: plan.ai.rules.map(mdInline),
      rhythmHtml: md(plan.ai.rhythm),
      templates: plan.ai.templates.map((tpl) => ({ title: tpl.title, prompt: code("text", tpl.prompt) })),
    },
  };
}
