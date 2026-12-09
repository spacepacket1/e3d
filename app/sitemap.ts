import type { MetadataRoute } from "next";

import { PRODUCTS } from "@/content/catalog";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

// Brand pages only. The crypto app (tokens, stories, theses) has its own sitemap on crypto.e3d.ai.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/manifesto/", "/deck/", "/products/", "/developers/", "/about/", ...PRODUCTS.map((p) => `/products/${p.slug}/`)];
  return paths.map((path) => ({ url: `${SITE_URL}${path}` }));
}
