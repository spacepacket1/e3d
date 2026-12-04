import Link from "next/link";

import { TIERS, byTier, type Product, type Tier } from "@/content/catalog";

export function Badges({ product }: { product: Product }) {
  return (
    <span className="badges">
      {product.live ? <span className="badge live">Live</span> : null}
      {product.repo ? <span className="badge oss">Open source</span> : null}
    </span>
  );
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.slug}/`} className="card">
      <Badges product={product} />
      <h3>{product.name}</h3>
      <p>{product.tagline}</p>
    </Link>
  );
}

const ORDER: Tier[] = ["start", "products", "build", "toolkit"];

/** The product hierarchy as a funnel of linked tiers (HTML, so it is accessible and responsive). */
export function Funnel() {
  return (
    <div className="funnel" role="group" aria-label="How E3D products relate">
      {ORDER.map((tier, i) => (
        <div key={tier}>
          {i > 0 ? <p className="funnel-arrow" aria-hidden="true">↓</p> : null}
          <section className="tier" data-tier={tier} aria-labelledby={`tier-${tier}`}>
            <header>
              <h3 id={`tier-${tier}`}>{TIERS[tier].title}</h3>
              <p>{TIERS[tier].blurb}</p>
            </header>
            <ul className="chips">
              {byTier(tier).map((p) => (
                <li key={p.slug}>
                  <Link href={`/products/${p.slug}/`} className={tier === "start" ? "chip lead" : "chip"}>
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      ))}
    </div>
  );
}
