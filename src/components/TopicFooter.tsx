import { Link } from "react-router";
import { useProgress } from "../lib/progress-context.ts";
import type { RenderedTopic } from "../lib/view-types.ts";
import { ArrowLeftIcon, ArrowRightIcon, CheckIcon } from "./Icons.tsx";

interface TopicFooterProps {
  topic: RenderedTopic;
  prev?: RenderedTopic;
  next?: RenderedTopic;
}

export function TopicFooter({ topic, prev, next }: TopicFooterProps) {
  const { isDone, setDone } = useProgress();
  const done = isDone(topic.slug);

  return (
    <footer className="mt-12 border-t border-border pt-8">
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          className={`btn ${done ? "" : "btn-primary"}`}
          aria-pressed={done}
          onClick={() => setDone(topic.slug, !done)}
        >
          {done && <CheckIcon />}
          {done ? "Topic done" : "Mark topic done"}
        </button>
        <p className="text-sm text-muted">
          Shortcuts: <kbd>j</kbd> next, <kbd>k</kbd> previous, <kbd>d</kbd> done
        </p>
      </div>

      <nav aria-label="Previous and next topic" className="mt-8 grid gap-3 sm:grid-cols-2">
        {prev ? (
          <Link to={`/topics/${prev.slug}`} rel="prev" className="rounded-xl border border-border p-4 hover:bg-surface">
            <span className="flex items-center gap-1 text-sm text-muted">
              <ArrowLeftIcon /> Previous
            </span>
            <span className="mt-1 block font-semibold">
              {prev.id}. {prev.title}
            </span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link
            to={`/topics/${next.slug}`}
            rel="next"
            className="rounded-xl border border-border p-4 text-right hover:bg-surface"
          >
            <span className="flex items-center justify-end gap-1 text-sm text-muted">
              Next <ArrowRightIcon />
            </span>
            <span className="mt-1 block font-semibold">
              {next.id}. {next.title}
            </span>
          </Link>
        )}
      </nav>
    </footer>
  );
}
