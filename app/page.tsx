import Link from "next/link";

import { Funnel, ProductCard } from "@/components/catalog-ui";
import { byTier } from "@/content/catalog";
import { buildMetadata, SITE_DESCRIPTION } from "@/lib/site";

export const metadata = buildMetadata({
  title: "E3D: Pilot and the E3D product family",
  description: SITE_DESCRIPTION,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <section className="hero wrap">
        <p className="eyebrow">E3D · Pilot-led</p>
        <h1>One question, several models, and the one place they disagree.</h1>
        <p className="lede">
          Pilot asks independent AI models the same question, lets them critique each other, and hands you a
          decision with the dissent attached. Start there, then explore the specialist products and open-source
          tools in the E3D family.
        </p>
        <div className="cta-row">
          <a className="btn" href="https://pilot.e3d.ai">Try Pilot</a>
          <Link className="btn ghost" href="/products/pilot/">How Pilot works</Link>
        </div>

        <figure className="disagree" aria-label="Illustration of a Pilot result">
          <div className="row"><span className="who">Model 1</span><span>Ship it Friday.</span></div>
          <div className="row"><span className="who">Model 2</span><span>Ship it Friday, behind a flag.</span></div>
          <div className="row split"><span className="who">Model 3</span><span>Wait: the migration is untested.</span></div>
          <div className="row"><span className="who">Result</span><span><span className="tag">majority · dissent kept</span></span></div>
          <figcaption className="note">Illustration of the shape of a result, not a real run.</figcaption>
        </figure>
      </section>

      <section className="section wrap" aria-labelledby="family">
        <p className="eyebrow">The family</p>
        <h2 id="family">E3D is a family of AI products and open-source tools.</h2>
        <p className="lede">Each names what goes in and what comes out, and most have open code behind them.</p>
        <Funnel />
      </section>

      <section className="section wrap" aria-labelledby="try">
        <p className="eyebrow">Specialist products</p>
        <h2 id="try">Finished results, one job each.</h2>
        <div className="grid">
          {byTier("products").map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      <section className="section wrap" aria-labelledby="build">
        <p className="eyebrow">For developers and agent builders</p>
        <h2 id="build">APIs, SDKs, MCP and an open toolkit.</h2>
        <p className="lede">
          Use the E3D API from TypeScript or Python, plug E3D data into Claude over MCP, or read and fork the
          open-source tools the products are built from.
        </p>
        <div className="cta-row">
          <Link className="btn" href="/developers/">Start building</Link>
          <a className="btn ghost" href="https://docs.e3d.ai">Read the docs</a>
        </div>
      </section>
    </>
  );
}
