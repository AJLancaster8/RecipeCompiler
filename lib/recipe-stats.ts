import type { Recipe, Step } from "../app/recipe-store";

const UNIT_SECONDS = { s: 1, m: 60, h: 3600 } as const;

// "1 hr 25 min", "45 min", "30 sec" — or null if no step has a time.
export function totalTime(steps: Step[]): string | null {
  const sec = steps.reduce((n, s) => n + (s.timeValue || 0) * UNIT_SECONDS[s.timeUnit], 0);
  if (sec <= 0) return null;
  const h = Math.floor(sec / 3600);
  const m = Math.round((sec % 3600) / 60);
  if (h && m) return `${h} hr ${m} min`;
  if (h) return `${h} hr`;
  if (m) return `${m} min`;
  return `${Math.round(sec)} sec`;
}

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

// "8 ingredients · 5 steps · 45 min"
export function recipeSummary(recipe: Recipe): string {
  const parts = [plural(recipe.ingredients.length, "ingredient"), plural(recipe.steps.length, "step")];
  const time = totalTime(recipe.steps);
  if (time) parts.push(time);
  return parts.join(" · ");
}

// "Flour, eggs, milk, butter +3 more"
export function ingredientPreview(recipe: Recipe, max = 5): string {
  const names = recipe.ingredients.map((i) => i.name).filter(Boolean);
  if (names.length === 0) return "";
  const shown = names.slice(0, max).join(", ");
  return names.length > max ? `${shown} +${names.length - max} more` : shown;
}
