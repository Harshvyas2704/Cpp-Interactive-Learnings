import plan from "virtual:cpp-plan";

/** Step 1 only: a raw dump of the parsed data to check the parser. */
export function App() {
  return (
    <main className="mx-auto max-w-3xl p-6 font-sans">
      <h1 className="text-2xl font-semibold">{plan.title}</h1>
      <p className="mt-2 text-sm">
        {plan.phases.length} phases, {plan.topics.length} topics, {plan.ai.rules.length} rules,{" "}
        {plan.ai.templates.length} prompt templates
      </p>
      {plan.phases.map((phase) => (
        <section key={phase.id} className="mt-6">
          <h2 className="text-lg font-semibold">
            {phase.number}. {phase.title} (weeks {phase.weeks}, ~{phase.hours} h)
          </h2>
          <ul className="mt-2 list-disc pl-6">
            {plan.topics
              .filter((t) => t.phaseId === phase.id)
              .map((t) => (
                <li key={t.slug}>
                  {t.id}. {t.title} <code className="text-xs">/topics/{t.slug}</code> ({t.hours} h,{" "}
                  {t.pairs.length} pair, {t.exercises.length} exercises, {t.quiz.length} quiz)
                </li>
              ))}
          </ul>
        </section>
      ))}
      <details className="mt-8">
        <summary className="cursor-pointer">Raw JSON</summary>
        <pre className="mt-2 overflow-x-auto text-xs">{JSON.stringify(plan, null, 2)}</pre>
      </details>
    </main>
  );
}
