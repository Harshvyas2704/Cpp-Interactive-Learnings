import { useEffect, useRef } from "react";
import { Link } from "react-router";
import { plan, topicsInPhase } from "../lib/plan.ts";
import { useProgress } from "../lib/progress-context.ts";
import { CheckIcon } from "./Icons.tsx";

/**
 * All topics grouped by phase. Desktop: a sticky sidebar.
 * Mobile: a horizontal row that scrolls on its own (the page never does).
 */
export function TopicNav({ currentSlug }: { currentSlug: string }) {
  const { isDone } = useProgress();
  const activeChip = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    activeChip.current?.scrollIntoView({ block: "nearest", inline: "center" });
  }, [currentSlug]);

  return (
    <nav aria-label="Topics">
      {/* Mobile / tablet: horizontal scroll row */}
      <div className="-mx-4 overflow-x-auto px-4 pb-2 lg:hidden">
        <ul className="flex w-max gap-2">
          {plan.topics.map((t) => {
            const current = t.slug === currentSlug;
            return (
              <li key={t.slug}>
                <Link
                  ref={current ? activeChip : undefined}
                  to={`/topics/${t.slug}`}
                  aria-current={current ? "page" : undefined}
                  className={`flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-full border px-3 text-sm ${
                    current ? "border-accent bg-accent-soft font-semibold text-accent" : "border-border"
                  }`}
                >
                  {isDone(t.slug) ? (
                    <CheckIcon className="text-ok" />
                  ) : (
                    <span className="font-mono text-xs text-muted">{t.id}</span>
                  )}
                  {t.title}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Desktop: sidebar */}
      <div className="hidden lg:block">
        {plan.phases.map((phase) => (
          <div key={phase.id} className="mb-5">
            <p className="mb-1 px-2 text-xs font-semibold uppercase tracking-wide text-muted">
              {phase.number}. {phase.title}
            </p>
            <ul>
              {topicsInPhase(phase.id).map((t) => {
                const current = t.slug === currentSlug;
                const done = isDone(t.slug);
                return (
                  <li key={t.slug}>
                    <Link
                      to={`/topics/${t.slug}`}
                      aria-current={current ? "page" : undefined}
                      className={`flex min-h-11 items-center gap-2 rounded-md px-2 py-1.5 text-[15px] leading-snug ${
                        current ? "bg-accent-soft font-semibold text-accent" : "hover:bg-surface"
                      }`}
                    >
                      <span className="flex w-6 shrink-0 justify-center">
                        {done ? (
                          <CheckIcon className="text-ok" />
                        ) : (
                          <span className="font-mono text-xs text-muted">{t.id}</span>
                        )}
                      </span>
                      <span>{t.title}</span>
                      {done && <span className="sr-only">(done)</span>}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </nav>
  );
}
