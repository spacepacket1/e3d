import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

// Staging (NEXT_PUBLIC_ALLOW_INDEXING unset) disallows everything; production sets it to "1".
export default function robots(): MetadataRoute.Robots {
  const allow = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "1";
  return {
    rules: allow ? { userAgent: "*", allow: "/" } : { userAgent: "*", disallow: "/" },
    sitemap: allow ? `${SITE_URL}/sitemap.xml` : undefined,
  };
}
