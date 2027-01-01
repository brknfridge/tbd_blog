import type { Category, Product } from "../types/product";
import { FAMILIAR_PRODUCT_IDS, JANUARY_PRODUCT_IDS, POOLS, YEAR_END_PRODUCT_IDS } from "../config";
import type { Slot } from "../types/game";
import { seededRng, shuffle, type Rng } from "./randomizer";

export const MANDATORY: readonly Category[] = ["grocery", "beauty", "luxury", "one_off"];

export interface QuizPick {
  product: Product;
  slot: Slot;
}

export class InsufficientProductsError extends Error {
  constructor(public readonly missing: string[]) {
    super(
      missing.length
        ? `Not enough verified products in: ${missing.join(", ")}.`
        : "Not enough verified products to build a quiz.",
    );
    this.name = "InsufficientProductsError";
  }
}

export function productPool(p: Product): number {
  return p.pool ?? 1;
}

/** The pool live on an IST date: the last entry in POOLS whose `from` is on or before it. */
export function poolForDate(dateKey: string): number {
  let pool = POOLS[0]!.pool;
  for (const p of POOLS) if (p.from <= dateKey) pool = p.pool;
  return pool;
}

export function latestPool(): number {
  return Math.max(...POOLS.map((p) => p.pool));
}

export function inPool(products: readonly Product[], pool: number): Product[] {
  if (pool === 9) return products.filter((p) => JANUARY_PRODUCT_IDS.has(p.id));
  if (pool === 8) return products.filter((p) => YEAR_END_PRODUCT_IDS.has(p.id));
  if (pool === 7) return products.filter((p) => FAMILIAR_PRODUCT_IDS.has(p.id));
  return products.filter((p) => productPool(p) === pool);
}

/** Only verified, priced, active records are ever playable. */
export function eligible(products: readonly Product[]): Product[] {
  return products
    .filter((p) => p.active && p.priceINR > 0 && p.priceSource && p.verifiedAt)
    .sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
}

/**
 * One product per mandatory category plus one wildcard from any category,
 * all distinct, in random order. `avoid` is a soft exclusion: those ids are
 * skipped when there are enough alternatives in that category.
 */
export function selectQuiz(
  products: readonly Product[],
  rng: Rng,
  avoid: ReadonlySet<string> = new Set(),
): QuizPick[] {
  const pool = eligible(products);
  const missing = MANDATORY.filter((c) => !pool.some((p) => p.category === c));
  if (missing.length || pool.length < MANDATORY.length + 1) {
    throw new InsufficientProductsError(missing);
  }

  const chosen = new Set<string>();
  const picks: QuizPick[] = [];
  const prefer = (candidates: Product[]): Product => {
    const fresh = candidates.filter((p) => !avoid.has(p.id));
    const list = shuffle(fresh.length ? fresh : candidates, rng);
    return list[0]!;
  };

  for (const category of MANDATORY) {
    const candidates = pool.filter((p) => p.category === category && !chosen.has(p.id));
    const product = prefer(candidates);
    chosen.add(product.id);
    picks.push({ product, slot: category });
  }

  const rest = pool.filter((p) => !chosen.has(p.id));
  const wildcard = prefer(rest);
  picks.push({ product: wildcard, slot: "wildcard" });

  return shuffle(picks, rng);
}

/** Days in one no-repeat rotation cycle (pool 9 is sized for exactly this). */
export const ROTATION_DAYS = 30;

/**
 * No-repeat daily selection for pool 9: each category is seeded-shuffled once per
 * 30-day cycle, day `offset` takes the next product from every category, and the
 * wildcard rotates through the categories drawing from the spare products beyond
 * the first 30. Over one cycle every product in the pool appears exactly once.
 * Requires at least 38 / 38 / 37 / 37 eligible products in MANDATORY order.
 */
export function selectRotatingQuiz(products: readonly Product[], dayOffset: number): QuizPick[] {
  const pool = eligible(products);
  const cycle = Math.floor(dayOffset / ROTATION_DAYS);
  const offset = ((dayOffset % ROTATION_DAYS) + ROTATION_DAYS) % ROTATION_DAYS;
  const byCategory = new Map<Category, Product[]>();
  for (const category of MANDATORY) {
    byCategory.set(
      category,
      shuffle(pool.filter((p) => p.category === category), seededRng(`spendle-pool9-${category}-${cycle}`)),
    );
  }
  const picks: QuizPick[] = MANDATORY.map((category) => {
    const product = byCategory.get(category)![offset];
    if (!product) throw new InsufficientProductsError([category]);
    return { product, slot: category };
  });
  const wildcardCategory = MANDATORY[offset % MANDATORY.length]!;
  const wildcard = byCategory.get(wildcardCategory)![ROTATION_DAYS + Math.floor(offset / MANDATORY.length)];
  if (!wildcard) throw new InsufficientProductsError([wildcardCategory]);
  picks.push({ product: wildcard, slot: "wildcard" });
  return shuffle(picks, seededRng(`spendle-pool9-order-${cycle}-${offset}`));
}
