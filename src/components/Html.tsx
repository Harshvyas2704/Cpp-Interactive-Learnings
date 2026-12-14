import type { ElementType } from "react";

interface HtmlProps {
  html: string;
  as?: ElementType;
  className?: string;
}

/** Renders HTML produced at build time from CPP-Learning-Plan.md. */
export function Html({ html, as: Tag = "div", className = "prose-content" }: HtmlProps) {
  return <Tag className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}
