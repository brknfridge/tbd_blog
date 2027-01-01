import { PRODUCTS } from "../../data/products";
import { eligible, inPool, MANDATORY } from "../quiz";
import { dailyQuiz, addDays } from "../dailyChallenge";

describe("product database", () => {
  it("keeps the 50 launch products and adds five 100-product refreshes plus curated pools, all with unique ids", () => {
    expect(inPool(PRODUCTS, 1)).toHaveLength(50);
    expect(inPool(PRODUCTS, 2)).toHaveLength(100);
    expect(inPool(PRODUCTS, 3)).toHaveLength(100);
    expect(inPool(PRODUCTS, 4)).toHaveLength(100);
    expect(inPool(PRODUCTS, 5)).toHaveLength(100);
    expect(inPool(PRODUCTS, 6)).toHaveLength(100);
    expect(eligible(inPool(PRODUCTS, 6))).toHaveLength(100);
    expect(eligible(inPool(PRODUCTS, 7))).toHaveLength(100);
    expect(inPool(PRODUCTS, 7).every(p => Boolean(p.imageUrl))).toBe(true);
    expect(eligible(inPool(PRODUCTS, 8))).toHaveLength(100);
    expect(inPool(PRODUCTS, 8).every(p => Boolean(p.imageUrl))).toBe(true);
    expect(eligible(inPool(PRODUCTS, 9))).toHaveLength(150);
    expect(inPool(PRODUCTS, 9).every(p => Boolean(p.imageUrl))).toBe(true);
    expect(new Set(PRODUCTS.map((p) => p.id)).size).toBe(550);
  });

  it("splits each refresh 30 / 20 / 30 / 20 across categories", () => {
    for (const pool of [2, 3, 4, 5, 6, 7, 8]) {
      const n = (c: string) => inPool(PRODUCTS, pool).filter((p) => p.category === c).length;
      expect([n("grocery"), n("beauty"), n("luxury"), n("one_off")], `pool ${pool}`).toEqual([30, 20, 30, 20]);
    }
  });

  it("splits pool 9 for the 30-day no-repeat rotation", () => {
    const n = (c: string) => inPool(PRODUCTS, 9).filter((p) => p.category === c).length;
    expect([n("grocery"), n("beauty"), n("luxury"), n("one_off")]).toEqual([38, 38, 37, 37]);
  });

  it("every active product has a verified price, https source and date", () => {
    for (const p of PRODUCTS.filter((p) => p.active)) {
      expect(p.priceINR, p.id).toBeGreaterThan(0);
      expect(Number.isInteger(p.priceINR), p.id).toBe(true);
      expect(p.priceSource, p.id).toMatch(/^https:\/\//);
      expect(p.verifiedAt, p.id).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it("inactive products explain why", () => {
    for (const p of PRODUCTS.filter((p) => !p.active)) expect(p.notes, p.id).toMatch(/INACTIVE/);
  });

  it("each pool covers every mandatory category", () => {
    for (const n of [1, 2, 3, 4, 5, 6, 7, 8, 9]) {
      const pool = eligible(inPool(PRODUCTS, n));
      for (const c of MANDATORY) expect(pool.some((p) => p.category === c), `pool ${n} ${c}`).toBe(true);
    }
  });

  it("does not reuse any of the previous seven days in the new pool", () => {
    const prior = new Set(Array.from({ length: 7 }, (_, i) =>
      dailyQuiz(PRODUCTS, addDays("2026-12-17", i))).flat().map((q) => q.product.id));
    expect(inPool(PRODUCTS, 6).every((p) => !prior.has(p.id))).toBe(true);
    expect(inPool(PRODUCTS, 7).every((p) => !prior.has(p.id))).toBe(true);
    expect(dailyQuiz(PRODUCTS, "2026-12-23").every((q) => q.product.pool === 5)).toBe(true);
    const familiar = new Set(inPool(PRODUCTS, 7).map(p => p.id));
    expect(dailyQuiz(PRODUCTS, "2026-12-24").every(q => familiar.has(q.product.id))).toBe(true);
  });

  it("rotates to a distinct year-end pool without touching earlier daily challenges", () => {
    const previousPool = new Set(inPool(PRODUCTS, 7).map(p => p.id));
    const historical = new Set(Array.from({ length: 37 }, (_, i) =>
      dailyQuiz(PRODUCTS, addDays("2026-11-22", i))).flat().map(q => q.product.id));
    const yearEnd = new Set(inPool(PRODUCTS, 8).map(p => p.id));
    expect(yearEnd.size).toBe(100);
    expect([...yearEnd].every(id => !previousPool.has(id) && !historical.has(id))).toBe(true);
    expect(dailyQuiz(PRODUCTS, "2026-12-28").every(q => previousPool.has(q.product.id))).toBe(true);
    expect(dailyQuiz(PRODUCTS, "2026-12-29").every(q => yearEnd.has(q.product.id))).toBe(true);
  });

  it("rotates to a distinct January pool, using every product once in 30 days", () => {
    const historical = new Set(Array.from({ length: 41 }, (_, i) =>
      dailyQuiz(PRODUCTS, addDays("2026-11-22", i))).flat().map(q => q.product.id));
    const january = new Set(inPool(PRODUCTS, 9).map(p => p.id));
    const previous = new Set([...inPool(PRODUCTS, 7), ...inPool(PRODUCTS, 8)].map(p => p.id));
    expect(january.size).toBe(150);
    expect([...january].every(id => !previous.has(id) && !historical.has(id))).toBe(true);
    // 1 Jan 2027 still draws from pool 8; pool 9 starts 2 Jan.
    expect(dailyQuiz(PRODUCTS, "2027-01-01").every(q => inPool(PRODUCTS, 8).some(p => p.id === q.product.id))).toBe(true);
    const month = Array.from({ length: 30 }, (_, i) =>
      dailyQuiz(PRODUCTS, addDays("2027-01-02", i))).flat().map(q => q.product.id);
    expect(month).toHaveLength(150);
    expect(new Set(month)).toEqual(january);
  });

  it("can build a valid daily quiz for every day of the next year", () => {
    for (let i = 0; i < 365; i++) {
      const quiz = dailyQuiz(PRODUCTS, addDays("2026-11-22", i));
      expect(quiz).toHaveLength(5);
      expect(new Set(quiz.map((q) => q.product.id)).size).toBe(5);
    }
  });
});

import { existsSync } from "node:fs";
import { resolve } from "node:path";

describe("product images", () => {
  it("every image a product points at exists locally", () => {
    for (const p of PRODUCTS.filter((p) => p.imageUrl)) {
      expect(p.imageUrl, p.id).toMatch(/^products\/.+\.webp$/);
      expect(existsSync(resolve(__dirname, "../../../public", p.imageUrl)), p.imageUrl).toBe(true);
    }
  });

  it("only the known plate-only product lacks a photo", () => {
    const noPhoto = PRODUCTS.filter((p) => p.active && !p.imageUrl).map((p) => p.id);
    expect(noPhoto).toEqual(["longines-master-collection-40"]);   // longines.com blocks image fetches
  });
});
