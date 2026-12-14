import { describe, expect, it } from "vitest";
import {
  STORAGE_KEY,
  emptyProgress,
  exportProgress,
  isStorageWritable,
  loadProgress,
  mergeProgress,
  parseImport,
  recordScore,
  saveProgress,
  setDone,
  toggleSolved,
  type KeyValueStorage,
  type Progress,
} from "../src/lib/progress-storage.ts";

function memoryStorage(initial: Record<string, string> = {}) {
  const data = new Map(Object.entries(initial));
  return {
    data,
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => void data.set(k, v),
    removeItem: (k: string) => void data.delete(k),
  };
}

const throwing: KeyValueStorage & Pick<Storage, "removeItem"> = {
  getItem: () => {
    throw new Error("SecurityError");
  },
  setItem: () => {
    throw new Error("QuotaExceededError");
  },
  removeItem: () => {
    throw new Error("SecurityError");
  },
};

const sample: Progress = {
  version: 1,
  done: { "how-cpp-runs": true },
  solved: { "how-cpp-runs": [1, 3] },
  bestScore: { "how-cpp-runs": 3 },
};

describe("load and save", () => {
  it("returns empty progress when nothing is stored", () => {
    expect(loadProgress(memoryStorage())).toEqual(emptyProgress());
  });

  it("returns empty progress when there is no storage at all", () => {
    expect(loadProgress(undefined)).toEqual(emptyProgress());
    expect(saveProgress(sample, undefined)).toBe(false);
  });

  it("round-trips through storage", () => {
    const storage = memoryStorage();
    expect(saveProgress(sample, storage)).toBe(true);
    expect(storage.data.has(STORAGE_KEY)).toBe(true);
    expect(loadProgress(storage)).toEqual(sample);
  });

  it("ignores corrupt or wrong-shaped data", () => {
    expect(loadProgress(memoryStorage({ [STORAGE_KEY]: "{not json" }))).toEqual(emptyProgress());
    expect(loadProgress(memoryStorage({ [STORAGE_KEY]: '{"version":2}' }))).toEqual(emptyProgress());
  });

  it("never throws when storage throws", () => {
    expect(loadProgress(throwing)).toEqual(emptyProgress());
    expect(saveProgress(sample, throwing)).toBe(false);
    expect(isStorageWritable(throwing)).toBe(false);
    expect(isStorageWritable(memoryStorage())).toBe(true);
  });
});

describe("updates", () => {
  it("setDone and toggleSolved don't mutate the input", () => {
    const p = emptyProgress();
    const a = setDone(p, "x", true);
    const b = toggleSolved(a, "x", 2);
    expect(p).toEqual(emptyProgress());
    expect(b.done.x).toBe(true);
    expect(b.solved.x).toEqual([2]);
    expect(toggleSolved(b, "x", 2).solved.x).toEqual([]);
  });

  it("keeps solved exercises sorted", () => {
    let p = emptyProgress();
    for (const n of [3, 1, 2]) p = toggleSolved(p, "x", n);
    expect(p.solved.x).toEqual([1, 2, 3]);
  });

  it("recordScore keeps the best score", () => {
    let p = recordScore(emptyProgress(), "x", 2);
    p = recordScore(p, "x", 1);
    expect(p.bestScore.x).toBe(2);
    p = recordScore(p, "x", 4);
    expect(p.bestScore.x).toBe(4);
    expect(recordScore(emptyProgress(), "x", 0).bestScore.x).toBe(0);
  });
});

describe("export and import", () => {
  it("exported JSON imports back to the same progress", () => {
    const result = parseImport(exportProgress(sample));
    expect(result).toEqual({ ok: true, progress: sample });
  });

  it("rejects invalid input with a readable error", () => {
    const bad = parseImport("hello");
    expect(bad.ok).toBe(false);
    const wrongShape = parseImport('{"done": "yes"}');
    expect(wrongShape.ok).toBe(false);
    if (!wrongShape.ok) expect(wrongShape.error).toMatch(/exported progress/);
  });

  it("merge never loses progress from either side", () => {
    const other: Progress = {
      version: 1,
      done: { "how-cpp-runs": false, pointers: true },
      solved: { "how-cpp-runs": [2, 3], pointers: [1] },
      bestScore: { "how-cpp-runs": 2, pointers: 4 },
    };
    expect(mergeProgress(sample, other)).toEqual({
      version: 1,
      done: { "how-cpp-runs": true, pointers: true },
      solved: { "how-cpp-runs": [1, 2, 3], pointers: [1] },
      bestScore: { "how-cpp-runs": 3, pointers: 4 },
    });
  });
});
