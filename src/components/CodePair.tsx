import type { RenderedPair } from "../lib/view-types.ts";
import { CodeBlock } from "./CodeBlock.tsx";

/** JavaScript and C++ side by side on wide screens, stacked on narrow ones. */
export function CodePair({ pair }: { pair: RenderedPair }) {
  return (
    <div className="mt-6 first:mt-0">
      {pair.label && <h3 className="mb-3 text-lg font-semibold">{pair.label}</h3>}
      <div className="grid gap-4 xl:grid-cols-2">
        <CodeBlock code={pair.js} />
        <CodeBlock code={pair.cpp} />
      </div>
    </div>
  );
}
