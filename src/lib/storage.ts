import { Comparison } from "./types";

const KEY = "property-comparisons";

export function loadComparisons(): Comparison[] {
  if (typeof window === "undefined") return [];
  const raw = window.localStorage.getItem(KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as Comparison[];
  } catch {
    return [];
  }
}

export function saveComparisons(list: Comparison[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify(list));
}

export function addComparison(c: Comparison) {
  const list = loadComparisons();
  list.unshift(c); // newest first
  saveComparisons(list);
}

export function getComparison(id: string): Comparison | undefined {
  return loadComparisons().find((c) => c.id === id);
}
