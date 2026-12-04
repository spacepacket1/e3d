import { ProductCard } from "@/components/catalog-ui";
import { byTier } from "@/content/catalog";
import { GITHUB_ORG_URL, buildMetadata } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Developers",
  description: "Build with E3D: the API and SDK, the MCP server, the agent scaffold, the E3D token, and the open-source toolkit.",
  path: "/developers/",
});

export default function DevelopersPage() {
  return (
    <div className="section wrap">
      <p className="eyebrow">Developers</p>
      <h1>Build with E3D</h1>
      <p className="lede">
        The E3D API powers the products. Use it from TypeScript or Python, as MCP tools in Claude, or through a
        reference agent scaffold. The toolkit underneath is open source.
      </p>
      <div className="cta-row">
        <a className="btn" href="https://docs.e3d.ai">Read the docs</a>
        <a className="btn ghost" href={GITHUB_ORG_URL}>GitHub</a>
      </div>

      <section style={{ marginTop: 48 }} aria-labelledby="surface">
        <h2 id="surface">The developer surface</h2>
        <div className="grid">
          {byTier("build").map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      <section style={{ marginTop: 48 }} aria-labelledby="toolkit">
        <h2 id="toolkit">Open-source toolkit</h2>
        <div className="grid">
          {byTier("toolkit").map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
