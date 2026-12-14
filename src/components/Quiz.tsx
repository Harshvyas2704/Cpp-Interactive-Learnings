import { useState } from "react";
import { useProgress } from "../lib/progress-context.ts";
import type { QuizQuestion } from "../lib/types.ts";
import { CheckIcon, CrossIcon } from "./Icons.tsx";

interface QuizProps {
  slug: string;
  questions: QuizQuestion[];
}

const letter = (i: number) => String.fromCharCode(97 + i);

/**
 * One click per question: the choice locks, then shows right/wrong and the
 * explanation. Options are real <button>s, so Tab + Enter/Space work.
 * The best score is saved when the last question is answered.
 */
export function Quiz({ slug, questions }: QuizProps) {
  const { progress, recordScore } = useProgress();
  const [answers, setAnswers] = useState<(number | undefined)[]>(() => questions.map(() => undefined));

  const answeredCount = answers.filter((a) => a !== undefined).length;
  const score = answers.filter((a, i) => a !== undefined && a === questions[i]?.answerIndex).length;
  const finished = answeredCount === questions.length;
  const best = progress.bestScore[slug];

  const choose = (qIndex: number, option: number) => {
    if (answers[qIndex] !== undefined) return;
    const next = answers.map((a, i) => (i === qIndex ? option : a));
    setAnswers(next);
    if (next.every((a) => a !== undefined)) {
      recordScore(slug, next.filter((a, i) => a === questions[i]?.answerIndex).length);
    }
  };

  return (
    <div className="space-y-6">
      <ol className="space-y-6">
        {questions.map((q, qi) => {
          const chosen = answers[qi];
          const answered = chosen !== undefined;
          const correct = chosen === q.answerIndex;
          return (
            <li key={qi} className="rounded-xl border border-border p-4 sm:p-5">
              <fieldset>
                <legend className="font-semibold">
                  {qi + 1}. {q.question}
                </legend>
                <div className="mt-3 grid gap-2">
                  {q.options.map((opt, oi) => {
                    const isAnswer = oi === q.answerIndex;
                    const isChosen = oi === chosen;
                    let tone = "border-border hover:bg-surface";
                    if (answered && isAnswer) tone = "border-ok bg-ok-soft";
                    else if (answered && isChosen) tone = "border-bad bg-bad-soft";
                    else if (answered) tone = "border-border opacity-70";
                    return (
                      <button
                        key={oi}
                        type="button"
                        onClick={() => choose(qi, oi)}
                        aria-disabled={answered}
                        aria-pressed={isChosen}
                        className={`flex min-h-11 w-full items-start gap-3 rounded-lg border px-3 py-2.5 text-left transition-colors ${tone} ${answered ? "cursor-default" : "cursor-pointer"}`}
                      >
                        <span className="font-mono text-sm leading-6 text-muted">{letter(oi)})</span>
                        <span className="min-w-0 flex-1 [overflow-wrap:anywhere]">{opt}</span>
                        {answered && isAnswer && <CheckIcon className="mt-1 shrink-0 text-ok" />}
                        {answered && isChosen && !isAnswer && <CrossIcon className="mt-1 shrink-0 text-bad" />}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
              <div aria-live="polite">
                {answered && (
                  <p className="mt-3">
                    <strong className={correct ? "text-ok" : "text-bad"}>
                      {correct ? "Correct." : `Not quite. The answer is ${letter(q.answerIndex)}).`}
                    </strong>{" "}
                    {q.explanation}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-surface p-4" aria-live="polite">
        <p>
          {finished ? (
            <>
              <strong>
                Score: {score} / {questions.length}
              </strong>
              {best !== undefined && <span className="text-muted"> · Best: {best} / {questions.length}</span>}
            </>
          ) : (
            <span className="text-muted">
              Answered {answeredCount} of {questions.length}
              {best !== undefined && ` · Best so far: ${best} / ${questions.length}`}
            </span>
          )}
        </p>
        {answeredCount > 0 && (
          <button type="button" className="btn" onClick={() => setAnswers(questions.map(() => undefined))}>
            Retry
          </button>
        )}
      </div>
    </div>
  );
}
