import { useEffect } from "react";

interface Shortcuts {
  onNext?: () => void;
  onPrev?: () => void;
  onToggleDone?: () => void;
}

function isTyping(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  return target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName);
}

/** j = next topic, k = previous topic, d = toggle done. Ignored while typing. */
export function useTopicShortcuts({ onNext, onPrev, onToggleDone }: Shortcuts): void {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey || isTyping(e.target)) return;
      if (e.key === "j" && onNext) onNext();
      else if (e.key === "k" && onPrev) onPrev();
      else if (e.key === "d" && onToggleDone) onToggleDone();
      else return;
      e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onNext, onPrev, onToggleDone]);
}
