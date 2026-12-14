/**
 * Build-time parser: CPP-Learning-Plan.md -> typed, validated Plan data.
 *
 * It runs in Node (inside the Vite plugin and the tests), never in the browser.
 * Any structural problem throws PlanParseError with the line number, which
 * makes `npm run dev` / `npm run build` fail with a readable message.
 */
import {
  CodeLangSchema,
  PlanSchema,
  type AiGuide,
  type Block,
  type CodeLang,
  type CodePair,
  type CodeSnippet,
  type Exercise,
  type Phase,
  type Plan,
  type PromptTemplate,
  type QuizQuestion,
  type Topic,
} from "../src/lib/types.ts";

export class PlanParseError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "PlanParseError";
  }
}

const FILE = "CPP-Learning-Plan.md";

function fail(message: string, line?: number): never {
  throw new PlanParseError(line ? `${FILE}:${line}: ${message}` : `${FILE}: ${message}`);
}

// ---------------------------------------------------------------------------
// Low-level structure: lines -> sections -> nodes
// ---------------------------------------------------------------------------

interface Line {
  text: string;
  /** 1-based line number in the .md file, for error messages. */
  no: number;
}

interface Section {
  heading: string;
  line: number;
  body: Line[];
}

const FENCE_RE = /^(\s*)```(\w*)\s*$/;

/**
 * Split lines on headings of exactly `level` (# count). Code fences are
 * skipped, so "# CMakeLists.txt" inside a code block is not a heading.
 */
function splitSections(lines: Line[], level: number): { preamble: Line[]; sections: Section[] } {
  const prefix = `${"#".repeat(level)} `;
  const preamble: Line[] = [];
  const sections: Section[] = [];
  let inFence = false;

  for (const line of lines) {
    if (FENCE_RE.test(line.text)) inFence = !inFence;
    if (!inFence && line.text.startsWith(prefix)) {
      sections.push({ heading: line.text.slice(prefix.length).trim(), line: line.no, body: [] });
      continue;
    }
    const current = sections.at(-1);
    (current ? current.body : preamble).push(line);
  }
  if (inFence) fail("a code fence (```) is never closed");
  return { preamble, sections };
}

type Node =
  | { kind: "para"; text: string; line: number }
  | { kind: "code"; lang: string; code: string; line: number }
  | { kind: "details"; summary: string; children: Node[]; line: number };

const DETAILS_OPEN_RE = /^\s*<details><summary>(.*?)<\/summary>\s*$/;
const DETAILS_CLOSE_RE = /^\s*<\/details>\s*$/;

/**
 * Turn a run of lines into nodes: paragraphs (blank-line separated),
 * fenced code blocks, and <details> blocks. Indentation is removed from
 * paragraphs and code so quiz answers (indented under list items) parse
 * the same as top-level content.
 */
function toNodes(lines: Line[]): Node[] {
  const root: Node[] = [];
  const stack: { children: Node[]; line: number }[] = [{ children: root, line: 0 }];
  let para: Line[] = [];

  const target = (): Node[] => {
    const top = stack.at(-1);
    if (!top) throw new Error("unreachable: empty node stack");
    return top.children;
  };
  const flush = () => {
    const first = para[0];
    if (first) {
      target().push({
        kind: "para",
        text: para.map((l) => l.text.trimStart()).join("\n").trimEnd(),
        line: first.no,
      });
    }
    para = [];
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i] as Line;
    const fence = FENCE_RE.exec(line.text);

    if (fence) {
      flush();
      const indent = fence[1]?.length ?? 0;
      const lang = fence[2] ?? "";
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !FENCE_RE.test((lines[i] as Line).text)) {
        const raw = (lines[i] as Line).text;
        // Remove the fence's indentation, but never eat code characters.
        const strip = Math.min(indent, raw.length - raw.trimStart().length);
        codeLines.push(raw.slice(strip));
        i++;
      }
      if (i >= lines.length) fail("a code fence (```) is never closed", line.no);
      target().push({ kind: "code", lang, code: codeLines.join("\n"), line: line.no });
      continue;
    }

    const open = DETAILS_OPEN_RE.exec(line.text);
    if (open) {
      flush();
      const node: Node = { kind: "details", summary: (open[1] ?? "").trim(), children: [], line: line.no };
      target().push(node);
      stack.push({ children: node.children, line: line.no });
      continue;
    }

    if (DETAILS_CLOSE_RE.test(line.text)) {
      flush();
      if (stack.length === 1) fail("</details> without a matching <details>", line.no);
      stack.pop();
      continue;
    }

    if (line.text.trim() === "") flush();
    else para.push(line);
  }
  flush();
  const unclosed = stack.at(-1);
  if (stack.length > 1 && unclosed) fail("<details> is never closed", unclosed.line);
  return root;
}

function asLang(lang: string, line: number): CodeLang {
  const parsed = CodeLangSchema.safeParse(lang);
  if (!parsed.success) {
    fail(`unsupported code language "${lang || "(none)"}" (use one of ${CodeLangSchema.options.join(", ")})`, line);
  }
  return parsed.data;
}

/** Undo markdown backslash escapes, e.g. "\<\<" -> "<<". Used for plain-text quiz fields. */
export function unescapeMarkdown(s: string): string {
  return s.replace(/\\([\\`*_{}[\]()#+\-.!<>|])/g, "$1");
}

/** "Stack, heap and new/delete" -> "stack-heap-and-new-delete", "C++" -> "cpp". */
export function slugify(title: string): string {
  return title
    .toLowerCase()
    .replace(/c\+\+/g, "cpp")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Collect "- item" bullets, joining wrapped continuation lines. */
function bulletList(nodes: Node[], what: string, line: number): string[] {
  const items: string[] = [];
  for (const node of nodes) {
    if (node.kind !== "para") fail(`only a bullet list is expected in "${what}"`, node.line);
    for (const raw of node.text.split("\n")) {
      if (raw.startsWith("- ")) items.push(raw.slice(2).trim());
      else if (items.length > 0) items[items.length - 1] += ` ${raw.trim()}`;
      else fail(`expected a "- " bullet in "${what}"`, node.line);
    }
  }
  if (items.length === 0) fail(`"${what}" has no bullet points`, line);
  return items;
}

function paragraphs(nodes: Node[], what: string, line: number): string {
  const parts = nodes.map((n) => {
    if (n.kind !== "para") fail(`only text is expected in "${what}"`, n.line);
    return n.text;
  });
  if (parts.length === 0) fail(`"${what}" is empty`, line);
  return parts.join("\n\n");
}

// ---------------------------------------------------------------------------
// Topic sections
// ---------------------------------------------------------------------------

const REQUIRED_TOPIC_SECTIONS = [
  "In simple terms",
  "JavaScript vs C++",
  "What's different",
  "Common mistakes",
  "Exercises",
  "Quiz",
  "Learn it with Claude",
] as const;

function parsePairs(nodes: Node[], line: number): CodePair[] {
  const pairs: CodePair[] = [];
  let label: string | undefined;
  let js: string | undefined;

  for (const node of nodes) {
    if (node.kind === "para") {
      const m = /^\*\*(.+)\*\*$/.exec(node.text);
      if (!m) fail(`unexpected text in "JavaScript vs C++" (only **Label** lines are allowed)`, node.line);
      label = m[1];
    } else if (node.kind === "code" && node.lang === "js") {
      if (js !== undefined) fail("two ```js blocks in a row; each needs a ```cpp block after it", node.line);
      js = node.code;
    } else if (node.kind === "code" && node.lang === "cpp") {
      if (js === undefined) fail("a ```cpp block must come right after its ```js block", node.line);
      pairs.push(label === undefined ? { js, cpp: node.code } : { label, js, cpp: node.code });
      label = undefined;
      js = undefined;
    } else {
      fail(`unexpected ${node.kind} in "JavaScript vs C++"`, node.line);
    }
  }
  if (js !== undefined) fail("a ```js block has no matching ```cpp block", line);
  if (pairs.length === 0) fail(`"JavaScript vs C++" has no js/cpp code pair`, line);
  return pairs;
}

function solutionBlocks(nodes: Node[]): Block[] {
  const blocks: Block[] = [];
  for (const node of nodes) {
    if (node.kind === "para") {
      const last = blocks.at(-1);
      if (last?.kind === "text") last.markdown += `\n\n${node.text}`;
      else blocks.push({ kind: "text", markdown: node.text });
    } else if (node.kind === "code") {
      blocks.push({ kind: "code", lang: asLang(node.lang, node.line), code: node.code });
    } else {
      fail("nested <details> inside a solution", node.line);
    }
  }
  return blocks;
}

function parseExercises(nodes: Node[], line: number): Exercise[] {
  interface Draft {
    number: number;
    line: number;
    question: string[];
    givenCode?: CodeSnippet;
    hint?: string;
    solution?: Block[];
  }
  const drafts: Draft[] = [];

  for (const node of nodes) {
    const current = drafts.at(-1);
    const start = node.kind === "para" ? /^\*\*Exercise (\d+)\.\*\*\s*([\s\S]*)$/.exec(node.text) : null;

    if (start) {
      drafts.push({ number: Number(start[1]), line: node.line, question: [start[2] ?? ""] });
    } else if (!current) {
      fail(`"Exercises" must start with **Exercise 1.**`, node.line);
    } else if (node.kind === "para") {
      if (current.givenCode || current.hint) fail("unexpected text after the exercise's code or hint", node.line);
      current.question.push(node.text);
    } else if (node.kind === "code") {
      if (current.givenCode || current.hint) fail("only one code block is allowed in an exercise question", node.line);
      current.givenCode = { lang: asLang(node.lang, node.line), code: node.code };
    } else if (node.summary === "Hint") {
      if (current.hint) fail(`Exercise ${current.number} has two hints`, node.line);
      current.hint = paragraphs(node.children, `Exercise ${current.number} hint`, node.line);
    } else if (node.summary === "Solution") {
      if (current.solution) fail(`Exercise ${current.number} has two solutions`, node.line);
      current.solution = solutionBlocks(node.children);
    } else {
      fail(`unknown <details> summary "${node.summary}" (expected Hint or Solution)`, node.line);
    }
  }

  if (drafts.length === 0) fail(`"Exercises" has no exercises`, line);
  return drafts.map((d): Exercise => {
    if (!d.hint) fail(`Exercise ${d.number} is missing its Hint <details>`, d.line);
    if (!d.solution || d.solution.length === 0) fail(`Exercise ${d.number} is missing its Solution <details>`, d.line);
    const question = d.question.filter((q) => q.trim() !== "").join("\n\n");
    if (!question) fail(`Exercise ${d.number} has no question text`, d.line);
    const base = { number: d.number, question, hint: d.hint, solution: d.solution };
    return d.givenCode ? { ...base, givenCode: d.givenCode } : base;
  });
}

const OPTION_RE = /^- ([a-z])\) (.+)$/;
const ANSWER_RE = /^\*\*([a-z])\)\*\*\s*([\s\S]*)$/;

function parseQuiz(nodes: Node[], line: number): QuizQuestion[] {
  const questions: QuizQuestion[] = [];

  for (let i = 0; i < nodes.length; i++) {
    const node = nodes[i] as Node;
    if (node.kind !== "para") fail(`unexpected ${node.kind} in "Quiz"`, node.line);

    const [first = "", ...rest] = node.text.split("\n");
    const qMatch = /^\d+\.\s+(.+)$/.exec(first);
    if (!qMatch) fail(`expected a numbered quiz question like "1. ..."`, node.line);

    const rawOptions = rest.map((l) => {
      const m = OPTION_RE.exec(l.trim());
      if (!m) fail(`expected a quiz option like "- a) ..." but found "${l.trim()}"`, node.line);
      return { letter: m[1] ?? "", text: m[2] ?? "" };
    });
    rawOptions.forEach((o, idx) => {
      if (o.letter !== String.fromCharCode(97 + idx)) fail(`quiz options must be lettered a), b), c) ... in order`, node.line);
    });
    if (rawOptions.length < 2) fail("a quiz question needs at least two options", node.line);

    const details = nodes[i + 1];
    if (details?.kind !== "details" || details.summary !== "Answer") {
      fail(`quiz question "${qMatch[1]}" is missing its Answer <details>`, node.line);
    }
    i++;

    const answerText = paragraphs(details.children, "quiz answer", details.line);
    const a = ANSWER_RE.exec(answerText);
    if (!a) fail(`a quiz answer must start with the bold letter, like "**b)** ..."`, details.line);

    const answerIndex = (a[1] ?? "").charCodeAt(0) - 97;
    const option = rawOptions[answerIndex];
    if (!option) fail(`quiz answer "${a[1]})" doesn't match any option`, details.line);

    // The answer repeats the option text, then the explanation. Compare
    // without markdown escapes, since "int\*" and "int*" are the same text.
    const body = unescapeMarkdown((a[2] ?? "").trim());
    const optionText = unescapeMarkdown(option.text);
    if (!body.startsWith(optionText)) {
      fail(
        `quiz answer "${a[1]})" doesn't match option ${a[1]}).\n  option: ${optionText}\n  answer: ${body}`,
        details.line,
      );
    }
    const explanation = body.slice(optionText.length).replace(/^\.?\s*/, "");

    questions.push({
      question: unescapeMarkdown(qMatch[1] ?? ""),
      options: rawOptions.map((o) => unescapeMarkdown(o.text)),
      answerIndex,
      explanation,
    });
  }

  if (questions.length === 0) fail(`"Quiz" has no questions`, line);
  return questions;
}

function parseTopic(section: Section, phaseId: string): Topic {
  const head = /^(\d+)\.\s+(.+)$/.exec(section.heading);
  if (!head) fail(`topic heading must look like "## 01. Title", found "## ${section.heading}"`, section.line);
  const id = head[1] ?? "";
  const title = head[2] ?? "";

  const { preamble, sections } = splitSections(section.body, 3);
  const hoursLine = preamble.find((l) => l.text.trim() !== "");
  const hoursMatch = hoursLine ? /^_About ([\d.]+) hours?_$/.exec(hoursLine.text.trim()) : null;
  if (!hoursMatch) fail(`topic "${title}" needs an "_About N hours_" line under its heading`, section.line);

  const byName = new Map<string, Section>();
  for (const s of sections) {
    if (byName.has(s.heading)) fail(`topic "${title}" has two "### ${s.heading}" sections`, s.line);
    byName.set(s.heading, s);
  }
  const get = (name: (typeof REQUIRED_TOPIC_SECTIONS)[number]): { nodes: Node[]; line: number } => {
    const s = byName.get(name);
    if (!s) fail(`topic "${id}. ${title}" is missing the "### ${name}" section`, section.line);
    return { nodes: toNodes(s.body), line: s.line };
  };
  for (const name of REQUIRED_TOPIC_SECTIONS) get(name);

  const simple = get("In simple terms");
  const pairs = get("JavaScript vs C++");
  const diff = get("What's different");
  const mistakes = get("Common mistakes");
  const exercises = get("Exercises");
  const quiz = get("Quiz");
  const tutor = get("Learn it with Claude");

  const tutorCode = tutor.nodes.filter((n) => n.kind === "code");
  const tutorNode = tutorCode[0];
  if (tutorCode.length !== 1 || !tutorNode || tutorNode.kind !== "code") {
    fail(`"Learn it with Claude" in "${title}" needs exactly one code block`, tutor.line);
  }

  return {
    id,
    number: Number(id),
    slug: slugify(title),
    phaseId,
    title,
    hours: Number(hoursMatch[1]),
    simple: paragraphs(simple.nodes, "In simple terms", simple.line),
    pairs: parsePairs(pairs.nodes, pairs.line),
    diff: bulletList(diff.nodes, "What's different", diff.line),
    mistakes: bulletList(mistakes.nodes, "Common mistakes", mistakes.line),
    exercises: parseExercises(exercises.nodes, exercises.line),
    quiz: parseQuiz(quiz.nodes, quiz.line),
    tutorPrompt: tutorNode.code,
  };
}

// ---------------------------------------------------------------------------
// Front matter: roadmap table and the AI guide
// ---------------------------------------------------------------------------

interface RoadmapRow {
  title: string;
  weeks: string;
  hours: number;
  topicTitles: string[];
  line: number;
}

function parseRoadmap(section: Section): RoadmapRow[] {
  const rows: RoadmapRow[] = [];
  for (const l of section.body) {
    if (!l.text.startsWith("|")) continue;
    const cells = l.text.split("|").slice(1, -1).map((c) => c.trim());
    const name = /^\*\*(.+)\*\*$/.exec(cells[0] ?? "");
    if (!name) continue; // header and separator rows
    if (cells.length !== 4) fail("roadmap rows need 4 columns: Phase | Weeks | Topics | Hours", l.no);
    const hours = /([\d.]+)\s*h/.exec(cells[3] ?? "");
    if (!hours) fail(`roadmap hours must look like "~18 h", found "${cells[3]}"`, l.no);
    const topicTitles = [...(cells[2] ?? "").matchAll(/\[([^\]]+)\]\(#[^)]*\)/g)].map((m) => m[1] ?? "");
    rows.push({ title: name[1] ?? "", weeks: cells[1] ?? "", hours: Number(hours[1]), topicTitles, line: l.no });
  }
  if (rows.length === 0) fail('"## Roadmap" has no phase rows', section.line);
  return rows;
}

function parseAiGuide(section: Section): AiGuide {
  const { preamble, sections } = splitSections(section.body, 3);
  const rules: string[] = [];
  let rhythm = "";

  for (const node of toNodes(preamble)) {
    if (node.kind !== "para") continue;
    if (/^\d+\.\s/.test(node.text)) {
      for (const l of node.text.split("\n")) {
        const m = /^\d+\.\s+(.+)$/.exec(l);
        if (m) rules.push(m[1] ?? "");
        else if (rules.length > 0) rules[rules.length - 1] += ` ${l.trim()}`;
      }
    } else if (node.text.startsWith("**Weekly rhythm:**")) {
      rhythm = node.text;
    }
  }
  if (rules.length === 0) fail('"How to learn this with AI" has no numbered rules', section.line);

  const templatesSection = sections.find((s) => s.heading === "Prompt templates");
  if (!templatesSection) fail('"How to learn this with AI" is missing "### Prompt templates"', section.line);

  const templates: PromptTemplate[] = [];
  let title: string | undefined;
  for (const node of toNodes(templatesSection.body)) {
    if (node.kind === "para") {
      const m = /^\*\*(.+)\*\*$/.exec(node.text);
      if (m) title = m[1];
    } else if (node.kind === "code") {
      if (!title) fail("prompt template code block has no **Title** above it", node.line);
      templates.push({ title, prompt: node.code });
      title = undefined;
    }
  }
  if (templates.length === 0) fail("no prompt templates found", templatesSection.line);
  return { rules, rhythm, templates };
}

// ---------------------------------------------------------------------------
// Entry point
// ---------------------------------------------------------------------------

export function parsePlan(markdown: string): Plan {
  const lines: Line[] = markdown.replace(/\r\n?/g, "\n").split("\n").map((text, i) => ({ text, no: i + 1 }));
  const { sections: top } = splitSections(lines, 1);

  const [titleSection, ...phaseSections] = top;
  if (!titleSection) fail("the file must start with a '# Title' heading");

  const front = splitSections(titleSection.body, 2);
  const intro = toNodes(front.preamble)
    .flatMap((n) => (n.kind === "para" ? [n.text] : []))
    .join("\n\n");

  const findFront = (name: string): Section => {
    const s = front.sections.find((x) => x.heading === name);
    if (!s) fail(`missing the "## ${name}" section`, titleSection.line);
    return s;
  };
  const roadmap = parseRoadmap(findFront("Roadmap"));
  const ai = parseAiGuide(findFront("How to learn this with AI"));

  const phases: Phase[] = [];
  const topics: Topic[] = [];

  phaseSections.forEach((ps, idx) => {
    const m = /^Phase:\s*(.+?)\s*\(Weeks (.+)\)$/.exec(ps.heading);
    if (!m) fail(`phase heading must look like "# Phase: Name (Weeks 1 to 3)", found "# ${ps.heading}"`, ps.line);
    const title = m[1] ?? "";
    const weeks = m[2] ?? "";
    const phaseId = slugify(title);

    const row = roadmap.find((r) => r.title === title);
    if (!row) fail(`phase "${title}" is not in the Roadmap table`, ps.line);

    const { preamble, sections } = splitSections(ps.body, 2);
    if (sections.length === 0) fail(`phase "${title}" has no topics`, ps.line);
    const phaseTopics = sections.map((s) => parseTopic(s, phaseId));

    const listed = phaseTopics.map((t) => t.title);
    if (row.topicTitles.join("|") !== listed.join("|")) {
      fail(
        `the Roadmap row for "${title}" lists [${row.topicTitles.join(", ")}] but the phase contains [${listed.join(", ")}]`,
        row.line,
      );
    }

    phases.push({
      id: phaseId,
      number: idx + 1,
      title,
      weeks,
      intro: toNodes(preamble)
        .flatMap((n) => (n.kind === "para" && n.text !== "---" ? [n.text] : []))
        .join("\n\n"),
      hours: row.hours,
      topicSlugs: phaseTopics.map((t) => t.slug),
    });
    topics.push(...phaseTopics);
  });

  topics.forEach((t, i) => {
    if (t.number !== i + 1) fail(`topics must be numbered in order: expected ${String(i + 1).padStart(2, "0")}, found ${t.id} (${t.title})`);
  });

  const plan = { title: titleSection.heading, intro, phases, topics, ai };
  const result = PlanSchema.safeParse(plan);
  if (!result.success) {
    const issues = result.error.issues.map((i) => `  - ${i.path.join(".")}: ${i.message}`).join("\n");
    fail(`the parsed data is invalid:\n${issues}`);
  }
  return result.data;
}
