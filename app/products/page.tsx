import { Funnel, ProductCard } from "@/components/catalog-ui";
import { TIERS, byTier, type Tier } from "@/content/catalog";
import { buildMetadata } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Products",
  description: "Every E3D product and open-source tool: Pilot, Cast, LiquidityWatch, NetDoctor, Oppscan, E3D Crypto, E3D Maps and more.",
  path: "/products/",
});

const ORDER: Tier[] = ["start", "products", "build", "toolkit"];

export default function ProductsPage() {
  return (
    <div className="section wrap">
      <p className="eyebrow">Products</p>
      <h1>The E3D family</h1>
      <p className="lede">Live products you can use today, the developer surface, and the open-source toolkit underneath.</p>
      <Funnel />
      {ORDER.map((tier) => (
        <section key={tier} style={{ marginTop: 48 }} aria-labelledby={`all-${tier}`}>
          <h2 id={`all-${tier}`}>{TIERS[tier].title}</h2>
          <div className="grid">
            {byTier(tier).map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
