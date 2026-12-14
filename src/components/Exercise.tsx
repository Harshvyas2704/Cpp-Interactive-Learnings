import { useId, useState } from "react";
import { useProgress } from "../lib/progress-context.ts";
import type { RenderedExercise } from "../lib/view-types.ts";
import { CodeBlock } from "./CodeBlock.tsx";
import { Html } from "./Html.tsx";
import { CheckIcon } from "./Icons.tsx";

interface ExerciseProps {
  slug: string;
  exercise: RenderedExercise;
}

export function Exercise({ slug, exercise }: ExerciseProps) {
  const { isSolved, toggleSolved } = useProgress();
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const solved = isSolved(slug, exercise.number);
  const id = useId();

  return (
    <article
      id={`exercise-${exercise.number}`}
      className={`scroll-mt-6 rounded-xl border p-4 sm:p-5 ${solved ? "border-ok" : "border-border"}`}
    >
      <header className="flex items-center justify-between gap-3">
        <h3 className="text-lg font-semibold">Exercise {exercise.number}</h3>
        {solved && (
          <span className="inline-flex items-center gap-1 text-sm font-medium text-ok">
            <CheckIcon /> Solved
          </span>
        )}
      </header>

      <Html html={exercise.questionHtml} className="prose-content mt-2" />
      {exercise.givenCode && (
        <div className="mt-4">
          <CodeBlock code={exercise.givenCode} />
        </div>
      )}

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          className="btn"
          aria-expanded={showHint}
          aria-controls={`${id}-hint`}
          onClick={() => setShowHint((v) => !v)}
        >
          {showHint ? "Hide hint" : "Show hint"}
        </button>
        <button
          type="button"
          className="btn"
          aria-expanded={showSolution}
          aria-controls={`${id}-solution`}
          onClick={() => setShowSolution((v) => !v)}
        >
          {showSolution ? "Hide solution" : "Show solution"}
        </button>
        <button
          type="button"
          className="btn"
          aria-pressed={solved}
          onClick={() => toggleSolved(slug, exercise.number)}
        >
          {solved && <CheckIcon />}I solved it
        </button>
      </div>

      {showHint && (
        <div id={`${id}-hint`} className="mt-4 rounded-lg bg-surface p-4">
          <p className="mb-1 text-sm font-semibold text-muted">Hint</p>
          <Html html={exercise.hintHtml} />
        </div>
      )}

      {showSolution && (
        <div id={`${id}-solution`} className="mt-4 space-y-3">
          <p className="text-sm font-semibold text-muted">Solution</p>
          {exercise.solution.map((block, i) =>
            block.kind === "text" ? <Html key={i} html={block.html} /> : <CodeBlock key={i} code={block.code} />,
          )}
        </div>
      )}
    </article>
  );
}
