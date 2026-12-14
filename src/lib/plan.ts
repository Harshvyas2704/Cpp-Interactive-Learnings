import plan from "virtual:cpp-plan";
import type { Progress } from "./progress-storage.ts";
import type { RenderedPhase, RenderedTopic } from "./view-types.ts";

export { plan };
export const topics: RenderedTopic[] = plan.topics;

const indexBySlug = new Map(topics.map((t, i) => [t.slug, i]));
const phaseById = new Map(plan.phases.map((p) => [p.id, p]));

export interface TopicLookup {
  topic: RenderedTopic;
  phase: RenderedPhase;
  prev?: RenderedTopic;
  next?: RenderedTopic;
}

export function findTopic(slug: string | undefined): TopicLookup | undefined {
  const i = slug === undefined ? undefined : indexBySlug.get(slug);
  if (i === undefined) return undefined;
  const topic = topics[i];
  const phase = topic && phaseById.get(topic.phaseId);
  if (!topic || !phase) return undefined;
  return { topic, phase, prev: topics[i - 1], next: topics[i + 1] };
}

export function getPhase(id: string): RenderedPhase | undefined {
  return phaseById.get(id);
}

export function topicsInPhase(phaseId: string): RenderedTopic[] {
  return topics.filter((t) => t.phaseId === phaseId);
}

/** The first topic (in plan order) that isn't marked done. */
export function nextTopic(progress: Progress): RenderedTopic | undefined {
  return topics.find((t) => progress.done[t.slug] !== true);
}

export function countDone(progress: Progress, list: RenderedTopic[] = topics): number {
  return list.filter((t) => progress.done[t.slug] === true).length;
}
