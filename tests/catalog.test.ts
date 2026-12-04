import { describe, expect, it } from "vitest";

import { PRODUCTS, TIERS, bySlug } from "../src/content/catalog";

describe("catalog integrity", () => {
  it("has unique slugs", () => {
    const slugs = PRODUCTS.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("covers every tier", () => {
    for (const tier of Object.keys(TIERS)) {
      expect(PRODUCTS.some((p) => p.tier === tier), tier).toBe(true);
    }
  });

  it("leads with Pilot, and only Pilot is in the start tier", () => {
    const start = PRODUCTS.filter((p) => p.tier === "start");
    expect(start.map((p) => p.slug)).toEqual(["pilot"]);
  });

  it("resolves every relation to a real product and never to itself", () => {
    for (const p of PRODUCTS) {
      for (const r of p.relations) {
        expect(bySlug(r.slug), `${p.slug} -> ${r.slug}`).toBeDefined();
        expect(r.slug).not.toBe(p.slug);
      }
    }
  });

  it("only links public E3D repository URLs", () => {
    for (const p of PRODUCTS) {
      if (p.repo) expect(p.repo).toMatch(/^https:\/\/github\.com\/spacepacket1\/e3d-[a-z0-9-]+$/);
    }
  });

  it("requires sources and at least one fact for every entry", () => {
    for (const p of PRODUCTS) {
      expect(p.sources.length, `${p.slug} sources`).toBeGreaterThan(0);
      expect(p.whatItDoes.length, `${p.slug} whatItDoes`).toBeGreaterThan(0);
    }
  });

  it("uses https for all live and docs links", () => {
    for (const p of PRODUCTS) {
      for (const link of [p.live, p.docs]) if (link) expect(link.url).toMatch(/^https:\/\//);
    }
  });

  it("does not mention mobile (no App Store link yet)", () => {
    expect(PRODUCTS.some((p) => /mobile|iphone|app store/i.test(p.slug + p.name))).toBe(false);
  });
});

import { MANIFESTO } from "../src/content/manifesto";

describe("manifesto", () => {
  it("has the eleven numbered sections in order", () => {
    expect(MANIFESTO.map((s) => s.n)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
  });

  it("only links to public https GitHub repos of the org", () => {
    const text = JSON.stringify(MANIFESTO);
    const links = [...text.matchAll(/\]\(([^)]+)\)/g)].map((m) => m[1]);
    expect(links.length).toBeGreaterThan(0);
    for (const l of links) expect(l).toMatch(/^https:\/\/github\.com\/spacepacket1\/[\w-]+$/);
  });
});
