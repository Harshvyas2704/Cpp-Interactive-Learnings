import { z } from "zod";

/**
 * Progress lives in localStorage under one key. Every access is wrapped in
 * try/catch: Safari private mode, blocked cookies or a full quota make
 * localStorage throw, and the app must still work (just without saving).
 *
 * All updaters are pure (old progress in, new progress out) so they are
 * easy to test and safe to use inside React state setters.
 */

export const STORAGE_KEY = "cpp-learning-progress";

export const ProgressSchema = z.object({
  version: z.literal(1),
  /** topic slug -> done */
  done: z.record(z.string(), z.boolean()),
  /** topic slug -> solved exercise numbers (1-based) */
  solved: z.record(z.string(), z.array(z.number().int().positive())),
  /** topic slug -> best quiz score (correct answers) */
  bestScore: z.record(z.string(), z.number().int().nonnegative()),
});

export type Progress = z.infer<typeof ProgressSchema>;

/** The subset of the Storage API we use, so tests can pass a fake. */
export type KeyValueStorage = Pick<Storage, "getItem" | "setItem">;

export function emptyProgress(): Progress {
  return { version: 1, done: {}, solved: {}, bestScore: {} };
}

export function getBrowserStorage(): Storage | undefined {
  try {
    return typeof window === "undefined" ? undefined : window.localStorage;
  } catch {
    return undefined; // accessing localStorage itself can throw
  }
}

/** True when localStorage exists and accepts writes. */
export function isStorageWritable(storage: Pick<Storage, "setItem" | "removeItem"> | undefined = getBrowserStorage()): boolean {
  if (!storage) return false;
  try {
    const probe = `${STORAGE_KEY}-probe`;
    storage.setItem(probe, "1");
    storage.removeItem(probe);
    return true;
  } catch {
    return false;
  }
}

export function loadProgress(storage: KeyValueStorage | undefined = getBrowserStorage()): Progress {
  if (!storage) return emptyProgress();
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) return emptyProgress();
    const parsed = ProgressSchema.safeParse(JSON.parse(raw));
    return parsed.success ? parsed.data : emptyProgress();
  } catch {
    return emptyProgress();
  }
}

/** Returns false when the progress could not be saved. */
export function saveProgress(progress: Progress, storage: KeyValueStorage | undefined = getBrowserStorage()): boolean {
  if (!storage) return false;
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(progress));
    return true;
  } catch {
    return false;
  }
}

export function exportProgress(progress: Progress): string {
  return JSON.stringify(progress, null, 2);
}

export type ImportResult = { ok: true; progress: Progress } | { ok: false; error: string };

export function parseImport(json: string): ImportResult {
  let data: unknown;
  try {
    data = JSON.parse(json);
  } catch {
    return { ok: false, error: "That isn't valid JSON. Paste the whole text from Export progress." };
  }
  const parsed = ProgressSchema.safeParse(data);
  if (!parsed.success) {
    return { ok: false, error: "The JSON doesn't look like exported progress from this app." };
  }
  return { ok: true, progress: parsed.data };
}

/**
 * Combine two progress objects without losing anything: a topic is done if
 * it's done in either, solved exercises are unioned, best score is the max.
 */
export function mergeProgress(a: Progress, b: Progress): Progress {
  const done: Record<string, boolean> = { ...a.done };
  for (const [slug, value] of Object.entries(b.done)) done[slug] = Boolean(done[slug]) || value;

  const solved: Record<string, number[]> = { ...a.solved };
  for (const [slug, nums] of Object.entries(b.solved)) {
    solved[slug] = [...new Set([...(solved[slug] ?? []), ...nums])].sort((x, y) => x - y);
  }

  const bestScore: Record<string, number> = { ...a.bestScore };
  for (const [slug, score] of Object.entries(b.bestScore)) bestScore[slug] = Math.max(bestScore[slug] ?? 0, score);

  return { version: 1, done, solved, bestScore };
}

export function setDone(p: Progress, slug: string, value: boolean): Progress {
  return { ...p, done: { ...p.done, [slug]: value } };
}

export function toggleSolved(p: Progress, slug: string, exercise: number): Progress {
  const current = p.solved[slug] ?? [];
  const next = current.includes(exercise)
    ? current.filter((n) => n !== exercise)
    : [...current, exercise].sort((x, y) => x - y);
  return { ...p, solved: { ...p.solved, [slug]: next } };
}

/** Keeps the best score; a lower score never overwrites a higher one. */
export function recordScore(p: Progress, slug: string, score: number): Progress {
  const best = p.bestScore[slug];
  if (best !== undefined && best >= score) return p;
  return { ...p, bestScore: { ...p.bestScore, [slug]: score } };
}
