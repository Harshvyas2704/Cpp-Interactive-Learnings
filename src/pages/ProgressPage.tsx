import { useId, useState } from "react";
import { Link } from "react-router";
import { CopyButton } from "../components/CopyButton.tsx";
import { CheckIcon } from "../components/Icons.tsx";
import { ProgressBar } from "../components/ProgressBar.tsx";
import { countDone, plan, topics } from "../lib/plan.ts";
import { useProgress } from "../lib/progress-context.ts";
import { exportProgress, parseImport } from "../lib/progress-storage.ts";

type ImportStatus = { kind: "ok" | "error"; message: string } | undefined;

export function ProgressPage() {
  const { progress, canSave, importProgress } = useProgress();
  const [showExport, setShowExport] = useState(false);
  const [importText, setImportText] = useState("");
  const [status, setStatus] = useState<ImportStatus>();
  const importId = useId();

  const done = countDone(progress);
  const exported = exportProgress(progress);
  const totalExercises = topics.reduce((n, t) => n + t.exercises.length, 0);
  const totalSolved = topics.reduce(
    (n, t) => n + t.exercises.filter((e) => progress.solved[t.slug]?.includes(e.number)).length,
    0,
  );

  const runImport = (mode: "merge" | "replace") => {
    const result = parseImport(importText);
    if (!result.ok) {
      setStatus({ kind: "error", message: result.error });
      return;
    }
    importProgress(result.progress, mode);
    setImportText("");
    setStatus({
      kind: "ok",
      message: mode === "merge" ? "Imported and merged with this laptop's progress." : "Imported. Progress replaced.",
    });
  };

  return (
    <div className="mx-auto max-w-4xl">
      <title>{`Progress · ${plan.title}`}</title>
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Progress</h1>
      {!canSave && (
        <p role="alert" className="mt-4 rounded-lg border border-bad bg-bad-soft p-3">
          This browser isn't letting the site use localStorage (private mode?). Progress lasts only until you close
          the tab. Use Export to keep it.
        </p>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-border p-4">
          <p className="text-sm text-muted">Topics done</p>
          <p className="text-2xl font-semibold">
            {done} / {topics.length}
          </p>
          <div className="mt-2">
            <ProgressBar value={done} max={topics.length} label="Topics done" />
          </div>
        </div>
        <div className="rounded-xl border border-border p-4">
          <p className="text-sm text-muted">Exercises solved</p>
          <p className="text-2xl font-semibold">
            {totalSolved} / {totalExercises}
          </p>
          <div className="mt-2">
            <ProgressBar value={totalSolved} max={totalExercises} label="Exercises solved" />
          </div>
        </div>
      </div>

      <div className="mt-8 overflow-x-auto rounded-xl border border-border">
        <table className="w-full text-left text-[15px]">
          <thead className="bg-surface text-sm text-muted">
            <tr>
              <th scope="col" className="px-3 py-2 font-medium">
                Topic
              </th>
              <th scope="col" className="px-3 py-2 font-medium">
                Done
              </th>
              <th scope="col" className="px-3 py-2 font-medium">
                Exercises
              </th>
              <th scope="col" className="px-3 py-2 font-medium">
                Best quiz
              </th>
            </tr>
          </thead>
          <tbody>
            {topics.map((t) => {
              const isDone = progress.done[t.slug] === true;
              const solved = t.exercises.filter((e) => progress.solved[t.slug]?.includes(e.number)).length;
              const best = progress.bestScore[t.slug];
              return (
                <tr key={t.slug} className="border-t border-border">
                  <th scope="row" className="px-3 py-2 font-normal">
                    <Link to={`/topics/${t.slug}`} className="hover:text-accent">
                      <span className="font-mono text-xs text-muted">{t.id}</span> {t.title}
                    </Link>
                  </th>
                  <td className="px-3 py-2">
                    {isDone ? (
                      <span className="inline-flex items-center gap-1 text-ok">
                        <CheckIcon /> <span className="sr-only sm:not-sr-only">Done</span>
                      </span>
                    ) : (
                      <span className="text-muted">-</span>
                    )}
                  </td>
                  <td className="whitespace-nowrap px-3 py-2">
                    {solved} / {t.exercises.length}
                  </td>
                  <td className="whitespace-nowrap px-3 py-2">
                    {best === undefined ? <span className="text-muted">-</span> : `${best} / ${t.quiz.length}`}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <section aria-labelledby="sync-title" className="mt-12">
        <h2 id="sync-title" className="text-2xl font-semibold tracking-tight">
          Move progress between laptops
        </h2>
        <p className="mt-2 max-w-[70ch] text-muted">
          Export on one laptop, paste on the other. Merge keeps everything from both (done on either counts as done,
          best scores win). Replace overwrites this laptop's progress.
        </p>

        <div className="mt-6">
          <h3 className="text-lg font-semibold">Export progress</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            <CopyButton text={exported} label="Copy progress JSON" className="btn-primary" />
            <button type="button" className="btn" aria-expanded={showExport} onClick={() => setShowExport((v) => !v)}>
              {showExport ? "Hide JSON" : "Show JSON"}
            </button>
          </div>
          {showExport && (
            <textarea
              readOnly
              value={exported}
              aria-label="Exported progress JSON"
              onFocus={(e) => e.currentTarget.select()}
              className="mt-3 h-48 w-full rounded-lg border border-border bg-code p-3 font-mono text-sm"
            />
          )}
        </div>

        <div className="mt-8">
          <label htmlFor={importId} className="text-lg font-semibold">
            Import progress
          </label>
          <textarea
            id={importId}
            value={importText}
            onChange={(e) => {
              setImportText(e.target.value);
              setStatus(undefined);
            }}
            placeholder='Paste the exported JSON here, e.g. {"version": 1, ...}'
            className="mt-3 h-40 w-full rounded-lg border border-border bg-code p-3 font-mono text-sm"
          />
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              className="btn btn-primary"
              disabled={!importText.trim()}
              onClick={() => runImport("merge")}
            >
              Import and merge
            </button>
            <button type="button" className="btn" disabled={!importText.trim()} onClick={() => runImport("replace")}>
              Import and replace
            </button>
          </div>
          <div aria-live="polite">
            {status && (
              <p className={`mt-3 font-medium ${status.kind === "ok" ? "text-ok" : "text-bad"}`}>{status.message}</p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
