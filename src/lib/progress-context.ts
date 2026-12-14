import { createContext, useContext } from "react";
import type { Progress } from "./progress-storage.ts";

export interface ProgressApi {
  progress: Progress;
  /** False when localStorage is unavailable: progress lasts only for this tab. */
  canSave: boolean;
  isDone: (slug: string) => boolean;
  setDone: (slug: string, value: boolean) => void;
  isSolved: (slug: string, exercise: number) => boolean;
  toggleSolved: (slug: string, exercise: number) => void;
  recordScore: (slug: string, score: number) => void;
  importProgress: (incoming: Progress, mode: "merge" | "replace") => void;
}

export const ProgressContext = createContext<ProgressApi | null>(null);

export function useProgress(): ProgressApi {
  const api = useContext(ProgressContext);
  if (!api) throw new Error("useProgress must be used inside <ProgressProvider>");
  return api;
}
