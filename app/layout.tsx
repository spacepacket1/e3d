import type { Metadata, Viewport } from "next";

import "./globals.css";
import { SiteFooter, SiteHeader } from "@/components/chrome";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "E3D: An ever-evolving ecosystem of intelligence", template: "%s | E3D" },
  description: SITE_DESCRIPTION,
  icons: { icon: "/e3d_logo_200.png" },
  applicationName: SITE_NAME,
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
