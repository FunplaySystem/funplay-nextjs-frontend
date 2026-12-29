import { getTemplatedPage } from "./pages";

export type ModelFacts = {
  name: string;
  age?: string;
  people?: string;
  /** safe play area in feet, longer side first; missing where it still has to be confirmed */
  safe?: [number, number];
  safeLabel?: string;
  swatches: string[];
};

type Fact = { label: string; value: string };

const feet = (s: string) => [...s.matchAll(/(\d+(?:\.\d+)?)'(?:\s*(\d+(?:\.\d+)?)")?/g)].map((m) => +m[1] + +(m[2] ?? 0) / 12);

/** Main facts of a product, read from its own page, so that a range page always shows the same figures. */
export function modelFacts(href: string): ModelFacts {
  const page = getTemplatedPage(href);
  if (!page) throw new Error(`Range page: no product page at ${href}`);
  const hero = page.sections.find((s) => s.component === "ProductHero")?.props as { name: string; facts: Fact[]; colours: { swatch: string }[] };
  const fact = (...labels: string[]) => hero.facts.find((f) => labels.includes(f.label))?.value;
  const safeLabel = fact("Safe play area");
  const n = feet(safeLabel ?? "");
  const safe = n.length === 1 ? [n[0], n[0]] : n.length === 2 ? n.sort((a, b) => b - a) : undefined;
  return {
    name: hero.name,
    age: fact("Recommended age"),
    people: fact("Children at a time", "People at a time"),
    safe: safe as [number, number] | undefined,
    safeLabel: safe ? safeLabel : undefined,
    swatches: hero.colours.map((c) => c.swatch).filter(Boolean),
  };
}

const area = (m: ModelFacts) => (m.safe ? m.safe[0] * m.safe[1] : Infinity);

/** Smallest space first; models without a confirmed size last. */
export const bySpace = <T extends ModelFacts>(models: T[]) => [...models].sort((a, b) => area(a) - area(b) || a.name.localeCompare(b.name));

/** "3 to 12 years" for a group of models: lowest to highest age, or null if a model has no upper age. */
export function ageSpan(models: ModelFacts[]) {
  const n = models.map((m) => /^(\d+) to (\d+) years$/.exec(m.age ?? ""));
  if (!n.length || n.some((x) => !x)) return null;
  return `${Math.min(...n.map((x) => +x![1]))} to ${Math.max(...n.map((x) => +x![2]))} years`;
}
