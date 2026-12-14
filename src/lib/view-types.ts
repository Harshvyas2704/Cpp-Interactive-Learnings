import type { CodeLang, Phase, QuizQuestion } from "./types.ts";

/**
 * The shape the browser receives: the parsed Plan, with markdown already
 * turned into HTML and code already highlighted by Shiki at build time.
 */

export interface RenderedCode {
  lang: CodeLang;
  /** Original source, used by Copy and Compiler Explorer. */
  code: string;
  /** Shiki-highlighted <pre> markup. */
  html: string;
  /** True when "Open in Compiler Explorer" makes sense for this block. */
  runnable: boolean;
}

export type RenderedBlock = { kind: "text"; html: string } | { kind: "code"; code: RenderedCode };

export interface RenderedExercise {
  number: number;
  questionHtml: string;
  givenCode?: RenderedCode;
  hintHtml: string;
  solution: RenderedBlock[];
}

export interface RenderedPair {
  label?: string;
  js: RenderedCode;
  cpp: RenderedCode;
}

export interface RenderedTopic {
  id: string;
  number: number;
  slug: string;
  phaseId: string;
  title: string;
  hours: number;
  simpleHtml: string;
  pairs: RenderedPair[];
  diffHtml: string[];
  mistakesHtml: string[];
  exercises: RenderedExercise[];
  quiz: QuizQuestion[];
  tutorPrompt: RenderedCode;
}

export type RenderedPhase = Omit<Phase, "intro"> & { introHtml: string };

export interface RenderedPlan {
  title: string;
  introHtml: string;
  phases: RenderedPhase[];
  topics: RenderedTopic[];
  ai: {
    rulesHtml: string[];
    rhythmHtml: string;
    templates: { title: string; prompt: RenderedCode }[];
  };
}
