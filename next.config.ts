import { fileURLToPath } from "node:url";

import type { NextConfig } from "next";

// Static export: nginx serves ./out directly. trailingSlash gives every route a
// directory index (/products/pilot/index.html) so nginx try_files works without
// rewrites, and so a missing path can never fall through to a SPA index.html.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    root: fileURLToPath(new URL(".", import.meta.url)),
  },
};

export default nextConfig;
