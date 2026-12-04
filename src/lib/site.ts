import type { Metadata } from "next";

export const SITE_NAME = "E3D";
// Canonical origin. Override with NEXT_PUBLIC_SITE_URL (staging build uses https://brand.e3d.ai).
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://e3d.ai").replace(/\/$/, "");
export const COMPANY_URL = "https://futco.ai";
export const GITHUB_ORG_URL = "https://github.com/spacepacket1";

export const SITE_DESCRIPTION =
  "E3D is an open ecosystem of AI products, reusable components and experiments. Featured product: E3D Pilot, which asks several AI models one question and shows where they disagree.";

type MetaInput = { title: string; description: string; path: string };

export function buildMetadata({ title, description, path }: MetaInput): Metadata {
  const url = `${SITE_URL}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: SITE_NAME, type: "website" },
    twitter: { card: "summary", title, description },
  };
}
