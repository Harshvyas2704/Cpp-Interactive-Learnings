import { godboltUrl } from "../lib/godbolt.ts";
import type { RenderedCode } from "../lib/view-types.ts";
import { CopyButton } from "./CopyButton.tsx";
import { ExternalIcon } from "./Icons.tsx";

const LANG_LABEL: Record<RenderedCode["lang"], string> = {
  cpp: "C++",
  js: "JavaScript",
  bash: "Terminal",
  cmake: "CMake",
  text: "Prompt",
};

interface CodeBlockProps {
  code: RenderedCode;
  /** Overrides the language label in the header. */
  title?: string;
}

/**
 * A highlighted code block with its own horizontal scroll, a Copy button,
 * and (for standalone C++) a Compiler Explorer link. The HTML comes from
 * Shiki at build time, generated from our own .md, so it is trusted.
 */
export function CodeBlock({ code, title }: CodeBlockProps) {
  const wrap = code.lang === "text"; // long one-line prompts read better wrapped
  return (
    <figure className="min-w-0 overflow-hidden rounded-lg border border-border bg-code">
      <figcaption className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 border-b border-border py-1.5 pl-3 pr-1.5">
        <span className="text-sm font-medium text-muted">{title ?? LANG_LABEL[code.lang]}</span>
        <span className="flex flex-wrap gap-1.5">
          {code.runnable && (
            <a
              className="btn"
              href={godboltUrl(code.code)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open in Compiler Explorer (new tab)"
              title="Opens godbolt.org with GCC, -std=c++17 -O2"
            >
              <ExternalIcon />
              <span className="hidden sm:inline">Open in Compiler Explorer</span>
              <span className="sm:hidden">Compiler Explorer</span>
            </a>
          )}
          <CopyButton text={code.code} />
        </span>
      </figcaption>
      <div className={`code-body ${wrap ? "wrap" : ""}`} dangerouslySetInnerHTML={{ __html: code.html }} />
    </figure>
  );
}
