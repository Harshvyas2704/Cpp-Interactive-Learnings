import type { ReactNode } from "react";
import { useNavigate, useParams } from "react-router";
import { CodeBlock } from "../components/CodeBlock.tsx";
import { CodePair } from "../components/CodePair.tsx";
import { Exercise } from "../components/Exercise.tsx";
import { CheckIcon } from "../components/Icons.tsx";
import { Quiz } from "../components/Quiz.tsx";
import { TopicFooter } from "../components/TopicFooter.tsx";
import { TopicNav } from "../components/TopicNav.tsx";
import { Html } from "../components/Html.tsx";
import { findTopic, plan } from "../lib/plan.ts";
import { useProgress } from "../lib/progress-context.ts";
import { useTopicShortcuts } from "../lib/use-topic-shortcuts.ts";
import { NotFoundPage } from "./NotFoundPage.tsx";

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mt-10 scroll-mt-6">
      <h2 id={`${id}-title`} className="mb-4 text-2xl font-semibold tracking-tight">
        {title}
      </h2>
      {children}
    </section>
  );
}

export function TopicPage() {
  const { slug } = useParams();
  const found = findTopic(slug);
  const navigate = useNavigate();
  const { isDone, setDone } = useProgress();

  const prevSlug = found?.prev?.slug;
  const nextSlug = found?.next?.slug;
  const topicSlug = found?.topic.slug;

  useTopicShortcuts({
    onNext: () => {
      if (nextSlug) void navigate(`/topics/${nextSlug}`);
    },
    onPrev: () => {
      if (prevSlug) void navigate(`/topics/${prevSlug}`);
    },
    onToggleDone: () => {
      if (topicSlug) setDone(topicSlug, !isDone(topicSlug));
    },
  });

  if (!found) return <NotFoundPage />;
  const { topic, phase, prev, next } = found;
  const done = isDone(topic.slug);

  return (
    <div className="lg:grid lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-10">
      <title>{`${topic.id}. ${topic.title} · ${plan.title}`}</title>
      <aside className="mb-6 min-w-0 lg:sticky lg:top-6 lg:mb-0 lg:max-h-[calc(100dvh-3rem)] lg:self-start lg:overflow-y-auto">
        <TopicNav currentSlug={topic.slug} />
      </aside>

      {/* key resets exercise/quiz state when moving to another topic */}
      <article key={topic.slug} className="min-w-0">
        <header>
          <p className="text-sm text-muted">
            Phase {phase.number}: {phase.title} · About {topic.hours} hours
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">
            <span className="text-muted">{topic.id}.</span> {topic.title}
          </h1>
          {done && (
            <p className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-ok">
              <CheckIcon /> Done
            </p>
          )}
        </header>

        <div className="max-w-[70ch]">
          <Section id="simple" title="In simple terms">
            <Html html={topic.simpleHtml} />
          </Section>
        </div>

        <Section id="compare" title="JavaScript vs C++">
          {topic.pairs.map((pair, i) => (
            <CodePair key={i} pair={pair} />
          ))}
        </Section>

        <div className="max-w-[70ch]">
          <Section id="different" title="What's different">
            <ul className="prose-content">
              {topic.diffHtml.map((html, i) => (
                <li key={i} className="my-2" dangerouslySetInnerHTML={{ __html: html }} />
              ))}
            </ul>
          </Section>

          <Section id="mistakes" title="Common mistakes">
            <ul className="prose-content">
              {topic.mistakesHtml.map((html, i) => (
                <li key={i} className="my-2" dangerouslySetInnerHTML={{ __html: html }} />
              ))}
            </ul>
          </Section>
        </div>

        <Section id="exercises" title="Exercises">
          <div className="max-w-4xl space-y-5">
            {topic.exercises.map((ex) => (
              <Exercise key={ex.number} slug={topic.slug} exercise={ex} />
            ))}
          </div>
        </Section>

        <Section id="quiz" title="Quiz">
          <div className="max-w-[70ch]">
            <Quiz slug={topic.slug} questions={topic.quiz} />
          </div>
        </Section>

        <Section id="claude" title="Learn it with Claude">
          <div className="max-w-4xl">
            <p className="mb-3 text-muted">Paste this into Claude to go deeper on this topic.</p>
            <CodeBlock code={topic.tutorPrompt} title="Prompt" />
          </div>
        </Section>

        <div className="max-w-4xl">
          <TopicFooter topic={topic} prev={prev} next={next} />
        </div>
      </article>
    </div>
  );
}
