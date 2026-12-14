import { Link } from "react-router";
import { CodeBlock } from "../components/CodeBlock.tsx";
import { Html } from "../components/Html.tsx";
import { ArrowRightIcon, CheckIcon } from "../components/Icons.tsx";
import { ProgressBar } from "../components/ProgressBar.tsx";
import { TodayCard } from "../components/TodayCard.tsx";
import { countDone, nextTopic, plan, topics, topicsInPhase } from "../lib/plan.ts";
import { useProgress } from "../lib/progress-context.ts";

export function HomePage() {
  const { progress, isDone } = useProgress();
  const done = countDone(progress);
  const next = nextTopic(progress);
  const totalHours = plan.phases.reduce((sum, p) => sum + p.hours, 0);

  return (
    <div className="mx-auto max-w-5xl">
      <title>{plan.title}</title>

      {/* Hero */}
      <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:items-start">
        <div className="min-w-0">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{plan.title}</h1>
          <Html html={plan.introHtml} className="prose-content mt-4 max-w-[70ch] text-muted" />

          <div className="mt-6 max-w-md">
            <p className="flex items-baseline justify-between">
              <span className="text-lg font-semibold">
                {done} / {topics.length} topics done
              </span>
              <span className="text-sm text-muted">about {totalHours} hours in total</span>
            </p>
            <div className="mt-2">
              <ProgressBar value={done} max={topics.length} label="Topics done" />
            </div>
          </div>

          <div className="mt-6">
            {next ? (
              <Link to={`/topics/${next.slug}`} className="btn btn-primary">
                {done === 0 ? "Start" : "Continue"}: {next.title}
                <ArrowRightIcon />
              </Link>
            ) : (
              <Link to={`/topics/${topics[0]?.slug ?? ""}`} className="btn btn-primary">
                All done. Review from the start
                <ArrowRightIcon />
              </Link>
            )}
          </div>
        </div>
        <TodayCard />
      </section>

      {/* Phases */}
      <section aria-labelledby="phases-title" className="mt-14">
        <h2 id="phases-title" className="text-2xl font-semibold tracking-tight">
          The plan
        </h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {plan.phases.map((phase) => {
            const list = topicsInPhase(phase.id);
            const phaseDone = countDone(progress, list);
            return (
              <article key={phase.id} className="flex flex-col rounded-xl border border-border p-5">
                <p className="text-sm text-muted">
                  Phase {phase.number} · Weeks {phase.weeks} · ~{phase.hours} h
                </p>
                <h3 className="mt-1 text-xl font-semibold">{phase.title}</h3>
                <Html html={phase.introHtml} className="prose-content mt-1 text-[15px] text-muted" />
                <div className="mt-3 flex items-center gap-3">
                  <ProgressBar value={phaseDone} max={list.length} label={`${phase.title} progress`} />
                  <span className="shrink-0 text-sm text-muted">
                    {phaseDone} / {list.length}
                  </span>
                </div>
                <ul className="mt-3">
                  {list.map((t) => (
                    <li key={t.slug}>
                      <Link
                        to={`/topics/${t.slug}`}
                        className="flex min-h-11 items-center gap-2 rounded-md px-2 hover:bg-surface"
                      >
                        <span className="flex w-6 shrink-0 justify-center">
                          {isDone(t.slug) ? (
                            <CheckIcon className="text-ok" />
                          ) : (
                            <span className="font-mono text-xs text-muted">{t.id}</span>
                          )}
                        </span>
                        <span className="flex-1">{t.title}</span>
                        <span className="text-sm text-muted">{t.hours} h</span>
                        {isDone(t.slug) && <span className="sr-only">(done)</span>}
                      </Link>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </section>

      {/* AI learning rules */}
      <section aria-labelledby="ai-title" className="mt-14">
        <h2 id="ai-title" className="text-2xl font-semibold tracking-tight">
          How to learn this with AI
        </h2>
        <ol className="prose-content mt-4 max-w-[70ch]">
          {plan.ai.rulesHtml.map((html, i) => (
            <li key={i} className="my-2" dangerouslySetInnerHTML={{ __html: html }} />
          ))}
        </ol>
        <Html html={plan.ai.rhythmHtml} className="prose-content mt-4 max-w-[70ch] rounded-xl bg-surface p-4" />

        <h3 className="mt-10 text-xl font-semibold">Prompt templates</h3>
        <div className="mt-4 grid gap-5 md:grid-cols-2">
          {plan.ai.templates.map((tpl) => (
            <div key={tpl.title} className="min-w-0">
              <h4 className="mb-2 font-semibold">{tpl.title}</h4>
              <CodeBlock code={tpl.prompt} title="Prompt" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
