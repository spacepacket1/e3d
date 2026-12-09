import { PRODUCTS, TIERS, byTier, type Tier } from "@/content/catalog";
import { SITE_DESCRIPTION, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

const ORDER: Tier[] = ["start", "products", "build", "toolkit"];

export function GET() {
  const lines = [
    "# E3D",
    "",
    `> ${SITE_DESCRIPTION}`,
    "",
    "E3D is an open ecosystem of AI products, reusable components and experiments; E3D Pilot is its featured product. Read the manifesto: " + SITE_URL + "/manifesto/ . Pitch deck: " + SITE_URL + "/deck/",
    "",
    "E3D is the products brand of FutCo (https://futco.ai). The crypto app, token registry and API data live at https://crypto.e3d.ai and https://e3d.ai/api.",
    "",
  ];
  for (const tier of ORDER) {
    lines.push(`## ${TIERS[tier].title}`, "");
    for (const p of byTier(tier)) {
      lines.push(`- [${p.name}](${SITE_URL}/products/${p.slug}/): ${p.tagline}`);
    }
    lines.push("");
  }
  lines.push(`Total products and tools: ${PRODUCTS.length}.`, "");
  return new Response(lines.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8" } });
}
