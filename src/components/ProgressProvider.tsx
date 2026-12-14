import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { ProgressContext, type ProgressApi } from "../lib/progress-context.ts";
import {
  STORAGE_KEY,
  isStorageWritable,
  loadProgress,
  mergeProgress,
  recordScore,
  saveProgress,
  setDone,
  toggleSolved,
  type Progress,
} from "../lib/progress-storage.ts";

/**
 * Holds progress in React state and mirrors it to localStorage.
 * Also listens for the "storage" event so two open tabs stay in sync.
 */
export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<Progress>(() => loadProgress());
  const [canSave] = useState(() => isStorageWritable());

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) setProgress(loadProgress());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const update = useCallback((fn: (p: Progress) => Progress) => setProgress(fn), []);

  const api = useMemo<ProgressApi>(
    () => ({
      progress,
      canSave,
      isDone: (slug) => progress.done[slug] === true,
      setDone: (slug, value) => update((p) => setDone(p, slug, value)),
      isSolved: (slug, n) => progress.solved[slug]?.includes(n) ?? false,
      toggleSolved: (slug, n) => update((p) => toggleSolved(p, slug, n)),
      recordScore: (slug, score) => update((p) => recordScore(p, slug, score)),
      importProgress: (incoming, mode) => update((p) => (mode === "merge" ? mergeProgress(p, incoming) : incoming)),
    }),
    [progress, canSave, update],
  );

  return <ProgressContext.Provider value={api}>{children}</ProgressContext.Provider>;
}
