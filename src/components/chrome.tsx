import Link from "next/link";

import { COMPANY_URL, GITHUB_ORG_URL } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/" className="brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/e3d_logo_200.png" alt="" width={30} height={30} />
          E3D
        </Link>
        <nav className="nav" aria-label="Primary">
          <Link href="/products/pilot/">Pilot</Link>
          <Link href="/products/">Products</Link>
          <Link href="/manifesto/">Manifesto</Link>
          <Link href="/deck/">Deck</Link>
          <Link href="/developers/">Developers</Link>
          <Link href="/about/">About</Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="cols">
          <div>
            <h2>E3D</h2>
            <ul>
              <li><Link href="/products/">All products</Link></li>
              <li><Link href="/manifesto/">Manifesto</Link></li>
              <li><Link href="/deck/">Pitch deck</Link></li>
              <li><Link href="/developers/">Developers</Link></li>
              <li><Link href="/about/">About</Link></li>
            </ul>
          </div>
          <div>
            <h2>Try</h2>
            <ul>
              <li><a href="https://pilot.e3d.ai">Pilot</a></li>
              <li><a href="https://cast.e3d.ai">Cast</a></li>
              <li><a href="https://connect.e3d.ai">Connect</a></li>
              <li><a href="https://liquiditywatch.e3d.ai">LiquidityWatch</a></li>
              <li><a href="https://crypto.e3d.ai">E3D Crypto</a></li>
            </ul>
          </div>
          <div>
            <h2>Build</h2>
            <ul>
              <li><a href="https://docs.e3d.ai">Docs</a></li>
              <li><a href={GITHUB_ORG_URL}>Open source on GitHub</a></li>
            </ul>
          </div>
          <div>
            <h2>Company</h2>
            <ul>
              <li><a href={COMPANY_URL}>FutCo</a></li>
              <li><a href={`${COMPANY_URL}/consulting`}>Consulting</a></li>
            </ul>
          </div>
        </div>
        <p className="fine">E3D is built by FutCo LLC. Most open-source projects are MIT licensed; E3D-Connect is AGPL-3.0. Nothing on this site is investment advice.</p>
      </div>
    </footer>
  );
}
