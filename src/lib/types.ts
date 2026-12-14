import { z } from "zod";

/**
 * Zod schemas for everything parsed out of CPP-Learning-Plan.md.
 * The TypeScript types are inferred from the schemas, so the runtime check
 * and the compile-time types can never drift apart.
 *
 * Fields named `markdown` hold the original markdown text, unchanged.
 */

export const CodeLangSchema = z.enum(["cpp", "js", "text", "bash", "cmake"]);

export const CodeSnippetSchema = z.object({
  lang: CodeLangSchema,
  code: z.string().min(1),
});

export const BlockSchema = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("text"), markdown: z.string().min(1) }),
  z.object({ kind: z.literal("code"), lang: CodeLangSchema, code: z.string().min(1) }),
]);

export const CodePairSchema = z.object({
  /** Shown above the pair when a topic has more than one (e.g. "Control flow"). */
  label: z.string().optional(),
  js: z.string().min(1),
  cpp: z.string().min(1),
});

export const ExerciseSchema = z.object({
  number: z.number().int().positive(),
  question: z.string().min(1),
  givenCode: CodeSnippetSchema.optional(),
  hint: z.string().min(1),
  /** Text and code in their original order. */
  solution: z.array(BlockSchema).min(1),
});

export const QuizQuestionSchema = z
  .object({
    question: z.string().min(1),
    options: z.array(z.string().min(1)).min(2),
    answerIndex: z.number().int().nonnegative(),
    explanation: z.string(),
  })
  .refine((q) => q.answerIndex < q.options.length, {
    message: "answerIndex points past the last option",
  });

export const TopicSchema = z.object({
  /** "01" … "21" */
  id: z.string().regex(/^\d{2}$/),
  number: z.number().int().positive(),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  phaseId: z.string().min(1),
  title: z.string().min(1),
  hours: z.number().positive(),
  simple: z.string().min(1),
  pairs: z.array(CodePairSchema).min(1),
  diff: z.array(z.string().min(1)).min(1),
  mistakes: z.array(z.string().min(1)).min(1),
  exercises: z.array(ExerciseSchema).min(1),
  quiz: z.array(QuizQuestionSchema).min(1),
  tutorPrompt: z.string().min(1),
});

export const PhaseSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  number: z.number().int().positive(),
  title: z.string().min(1),
  /** e.g. "1 to 3" */
  weeks: z.string().min(1),
  intro: z.string(),
  /** From the roadmap table ("~18 h" → 18). */
  hours: z.number().positive(),
  topicSlugs: z.array(z.string()).min(1),
});

export const PromptTemplateSchema = z.object({
  title: z.string().min(1),
  prompt: z.string().min(1),
});

export const AiGuideSchema = z.object({
  rules: z.array(z.string().min(1)).min(1),
  rhythm: z.string(),
  templates: z.array(PromptTemplateSchema).min(1),
});

export const PlanSchema = z
  .object({
    title: z.string().min(1),
    intro: z.string(),
    phases: z.array(PhaseSchema).min(1),
    topics: z.array(TopicSchema).min(1),
    ai: AiGuideSchema,
  })
  .superRefine((plan, ctx) => {
    const slugs = new Set<string>();
    for (const t of plan.topics) {
      if (slugs.has(t.slug)) {
        ctx.addIssue({ code: "custom", message: `Duplicate topic slug "${t.slug}"` });
      }
      slugs.add(t.slug);
    }
  });

export type CodeLang = z.infer<typeof CodeLangSchema>;
export type CodeSnippet = z.infer<typeof CodeSnippetSchema>;
export type Block = z.infer<typeof BlockSchema>;
export type CodePair = z.infer<typeof CodePairSchema>;
export type Exercise = z.infer<typeof ExerciseSchema>;
export type QuizQuestion = z.infer<typeof QuizQuestionSchema>;
export type Topic = z.infer<typeof TopicSchema>;
export type Phase = z.infer<typeof PhaseSchema>;
export type PromptTemplate = z.infer<typeof PromptTemplateSchema>;
export type AiGuide = z.infer<typeof AiGuideSchema>;
export type Plan = z.infer<typeof PlanSchema>;
