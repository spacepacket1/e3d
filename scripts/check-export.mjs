// Post-build guard: the static export must never contain a path that the e3d.ai
// backend owns, or the brand site could shadow it after cutover. Keep this list
// in sync with ops/nginx/e3d.ai.conf (reserved locations).
import { existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const OUT = new URL("../out", import.meta.url).pathname;

// Prefixes served by the existing backend / crypto app on e3d.ai.
const RESERVED = [
  "api", "apitest", "icons", "embed", "mcp", "webhooks", "grafana", "tabix",
  "token", "tokens", "stories", "theses", "insights", "price", "price-guide",
  "price-reference", "price-use-cases", "agents", "publicSubscribe",
  "timeseries_snapshots", ".well-known",
];

if (!existsSync(OUT)) {
  console.error("check-export: out/ not found; run next build first");
  process.exit(1);
}

const top = readdirSync(OUT).map((n) => n.replace(/\.(html|txt|xml|json)$/, ""));
const clashes = RESERVED.filter((r) => top.includes(r));
if (clashes.length) {
  console.error(`check-export: export contains reserved backend path(s): ${clashes.join(", ")}`);
  process.exit(1);
}

const must = ["index.html", "404.html", "robots.txt", "sitemap.xml", "llms.txt", "products/pilot/index.html", "manifesto/index.html", "deck/index.html", "deck/E3D_Ecosystem_Pitch_Deck.pdf", "e3d-ecosystem.svg", "media/brain-spin.mp4"];
const missing = must.filter((f) => !existsSync(join(OUT, f)) || statSync(join(OUT, f)).size === 0);
if (missing.length) {
  console.error(`check-export: missing or empty: ${missing.join(", ")}`);
  process.exit(1);
}
console.log(`check-export: ok (${top.length} top-level entries, no reserved paths)`);
