import { Link } from "react-router";
import { getPhase, nextTopic } from "../lib/plan.ts";
import { useProgress } from "../lib/progress-context.ts";
import { Html } from "./Html.tsx";

/** What to study today: the next unfinished topic and its unsolved exercises. */
export function TodayCard() {
  const { progress, isSolved } = useProgress();
  const topic = nextTopic(progress);

  if (!topic) {
    return (
      <section aria-labelledby="today-title" className="rounded-xl border border-border p-5">
        <h2 id="today-title" className="text-xl font-semibold">
          Today
        </h2>
        <p className="mt-2 text-muted">Every topic is done. Pick any topic to review, or retake a quiz.</p>
      </section>
    );
  }

  const phase = getPhase(topic.phaseId);
  const unsolved = topic.exercises.filter((e) => !isSolved(topic.slug, e.number));
  const best = progress.bestScore[topic.slug];

  return (
    <section aria-labelledby="today-title" className="rounded-xl border border-border p-5">
      <h2 id="today-title" className="text-sm font-semibold uppercase tracking-wide text-muted">
        Today
      </h2>
      <p className="mt-2 text-xl font-semibold">
        <Link to={`/topics/${topic.slug}`} className="hover:text-accent">
          {topic.id}. {topic.title}
        </Link>
      </p>
      <p className="text-sm text-muted">
        {phase ? `Phase ${phase.number}: ${phase.title} · ` : ""}About {topic.hours} hours
        {best !== undefined && ` · Quiz best ${best} / ${topic.quiz.length}`}
      </p>

      {unsolved.length === 0 ? (
        <p className="mt-4">All exercises solved. Finish the quiz and mark the topic done.</p>
      ) : (
        <>
          <p className="mt-4 font-medium">
            Unsolved exercises ({unsolved.length} of {topic.exercises.length})
          </p>
          <ul className="mt-2 space-y-2">
            {unsolved.map((e) => (
              <li key={e.number}>
                <Link
                  to={`/topics/${topic.slug}#exercise-${e.number}`}
                  className="block rounded-lg border border-border p-3 hover:bg-surface"
                >
                  <span className="text-sm font-semibold text-accent">Exercise {e.number}</span>
                  <Html html={e.questionHtml} className="prose-content line-clamp-2 text-[15px]" />
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
