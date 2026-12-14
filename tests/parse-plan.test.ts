import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parsePlan, PlanParseError, slugify, unescapeMarkdown } from "../scripts/parse-plan.ts";

const md = readFileSync(new URL("../CPP-Learning-Plan.md", import.meta.url), "utf8");
const plan = parsePlan(md);

const topic = (id: string) => {
  const t = plan.topics.find((x) => x.id === id);
  if (!t) throw new Error(`topic ${id} not found`);
  return t;
};

describe("parsePlan on the real CPP-Learning-Plan.md", () => {
  it("finds 4 phases and 21 topics in order", () => {
    expect(plan.phases.map((p) => p.title)).toEqual([
      "Foundations",
      "DSA in C++",
      "Memory and objects",
      "Systems for backend and AI",
    ]);
    expect(plan.phases.map((p) => p.hours)).toEqual([18, 14, 20, 18]);
    expect(plan.topics).toHaveLength(21);
    expect(plan.topics.map((t) => t.number)).toEqual(Array.from({ length: 21 }, (_, i) => i + 1));
  });

  it("gives every topic 3 exercises, 4 quiz questions and a tutor prompt", () => {
    for (const t of plan.topics) {
      expect(t.exercises, t.title).toHaveLength(3);
      expect(t.quiz, t.title).toHaveLength(4);
      expect(t.tutorPrompt.length, t.title).toBeGreaterThan(50);
    }
  });

  it("builds readable slugs", () => {
    expect(topic("01").slug).toBe("how-cpp-runs");
    expect(topic("12").slug).toBe("stack-heap-and-new-delete");
    expect(topic("21").slug).toBe("cpp-inside-ai-systems");
  });

  it("parses topic 01 content exactly", () => {
    const t = topic("01");
    expect(t.hours).toBe(2);
    expect(t.simple.startsWith("In JavaScript you run `node app.js`")).toBe(true);
    expect(t.pairs).toHaveLength(1);
    expect(t.pairs[0]?.label).toBeUndefined();
    expect(t.pairs[0]?.cpp).toContain('std::cout << "Hello, " << name << "\\n";');
    expect(t.diff).toHaveLength(5);
    expect(t.mistakes).toHaveLength(3);

    const q = t.quiz[0];
    expect(q?.answerIndex).toBe(1);
    expect(q?.options[1]).toBe("The old code from the last compile");
    expect(q?.explanation).toBe("The binary is a separate file. It only changes when you compile again.");
  });

  it("unescapes markdown in quiz text", () => {
    const q = topic("01").quiz[3];
    expect(q?.options[1]).toBe('std::cout << "x = " << x << "\\n";');
    expect(q?.explanation).toBe("cout with << chains values into the output stream.");
  });

  it("keeps labelled pairs for topics with more than one", () => {
    expect(topic("04").pairs.map((p) => p.label)).toEqual(["Control flow", "Functions"]);
    expect(topic("14").pairs.map((p) => p.label)).toEqual(["A class", "Interfaces and virtual"]);
  });

  it("captures given code and text-only solutions", () => {
    const ex = topic("12").exercises[0];
    expect(ex?.givenCode?.lang).toBe("cpp");
    expect(ex?.givenCode?.code).toContain("new int[1024]");

    const textOnly = topic("01").exercises[1];
    expect(textOnly?.solution.map((b) => b.kind)).toEqual(["text"]);
  });

  it("keeps text and code order in mixed solutions", () => {
    const sol = topic("16").exercises[1]?.solution;
    expect(sol?.map((b) => (b.kind === "code" ? `code:${b.lang}` : "text"))).toEqual(["text", "code:bash", "text"]);
    expect(topic("16").exercises[2]?.solution[0]).toMatchObject({ kind: "code", lang: "cmake" });
  });

  it("does not treat '# ...' lines inside code fences as headings", () => {
    expect(topic("16").pairs[0]?.cpp).toContain("# CMakeLists.txt");
  });

  it("parses the AI rules and 6 prompt templates", () => {
    expect(plan.ai.rules).toHaveLength(6);
    expect(plan.ai.rules[0]).toMatch(/^\*\*Type every example\.\*\*/);
    expect(plan.ai.rhythm).toMatch(/^\*\*Weekly rhythm:\*\*/);
    expect(plan.ai.templates.map((t) => t.title)).toEqual([
      "Teach me a topic",
      "Hint, not the answer",
      "Review my code",
      "Explain this error",
      "Quiz me",
      "Explain it back",
    ]);
  });
});

describe("parsePlan errors", () => {
  it("fails when a topic is missing a section", () => {
    const broken = md.replace("### Common mistakes", "### Typos");
    expect(() => parsePlan(broken)).toThrow(PlanParseError);
    expect(() => parsePlan(broken)).toThrow(/missing the "### Common mistakes" section/);
  });

  it("fails when a quiz answer doesn't match its option", () => {
    const broken = md.replace("**b)** The old code from the last compile.", "**b)** The new code.");
    expect(() => parsePlan(broken)).toThrow(/doesn't match option b\)/);
  });

  it("fails when a quiz answer letter has no option", () => {
    const broken = md.replace("**b)** The old code from the last compile.", "**f)** The old code from the last compile.");
    expect(() => parsePlan(broken)).toThrow(/doesn't match any option/);
  });

  it("fails when an exercise has no solution", () => {
    const broken = md.replace(
      /(\*\*Exercise 1\.\*\* Store a name[\s\S]*?)<details><summary>Solution<\/summary>[\s\S]*?<\/details>/,
      "$1",
    );
    expect(() => parsePlan(broken)).toThrow(/Exercise 1 is missing its Solution/);
  });

  it("reports the line number", () => {
    const broken = md.replace("### Common mistakes", "### Typos");
    expect(() => parsePlan(broken)).toThrow(/CPP-Learning-Plan\.md:\d+:/);
  });
});

describe("helpers", () => {
  it("slugify", () => {
    expect(slugify("Input, output and strings")).toBe("input-output-and-strings");
  });
  it("unescapeMarkdown", () => {
    expect(unescapeMarkdown("a \\<\\< b \\* c")).toBe("a << b * c");
    expect(unescapeMarkdown('"\\n"')).toBe('"\\n"');
  });
});
