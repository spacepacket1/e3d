import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";

import { DECK, DECK_PDF } from "../src/content/deck";

describe("pitch deck", () => {
  it("has an image, a title and a real description for every slide", () => {
    expect(DECK).toHaveLength(15);
    DECK.forEach((s, i) => {
      const n = String(i + 1).padStart(2, "0");
      expect(existsSync(`public/deck/slide-${n}.jpg`), `slide-${n}.jpg`).toBe(true);
      expect(s.title.length).toBeGreaterThan(5);
      expect(s.alt.length, `alt ${n}`).toBeGreaterThan(80);
    });
  });

  it("ships the PDF under /deck/ so one nginx location serves page and assets", () => {
    expect(DECK_PDF.startsWith("/deck/")).toBe(true);
    expect(existsSync(`public${DECK_PDF}`)).toBe(true);
  });
});
