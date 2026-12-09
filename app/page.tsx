import Link from "next/link";

import { Funnel, ProductCard } from "@/components/catalog-ui";
import { BrainSpin, EcosystemMap } from "@/components/visuals";
import { byTier } from "@/content/catalog";
import { buildMetadata, SITE_DESCRIPTION } from "@/lib/site";

export const metadata = buildMetadata({
  title: "E3D: An ever-evolving ecosystem of intelligence",
  description: SITE_DESCRIPTION,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <section className="hero wrap">
        <div className="hero-grid">
          <BrainSpin />
          <div className="hero-copy">
            <p className="eyebrow">E3D · The ecosystem</p>
            <h1>An ever-evolving ecosystem of intelligence.</h1>
            <p className="lede">
              E3D is an open ecosystem of AI products, reusable components and experiments. Each project is useful on
              its own; together they form a growing foundation for discovering and building what comes next.
            </p>

            <section className="featured" aria-labelledby="featured">
              <p className="featured-label"><span aria-hidden="true">★</span> Featured product in the E3D ecosystem</p>
              <h2 id="featured">E3D Pilot</h2>
              <p className="featured-line">One question, several models, and the one place they disagree.</p>
              <p>
                Pilot asks independent AI models the same question, lets them critique each other, and hands you a
                decision with the dissent attached. It is the best place to start, and one product among many.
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
          </div>
        </div>
      </section>

      <section className="section wrap" aria-labelledby="map">
        <p className="eyebrow">How it compounds</p>
        <h2 id="map">Every capability becomes a building block for the next.</h2>
        <p className="lede">
          People and outside innovation feed a continuous cycle of discovering, connecting, reasoning, building,
          evaluating and learning. The cycle produces reusable capabilities and new products, which feed the next turn.
        </p>
        <EcosystemMap />
      </section>

      <section className="section wrap" aria-labelledby="manifesto">
        <p className="eyebrow">The manifesto</p>
        <h2 id="manifesto">The vision is bigger than any product.</h2>
        <blockquote className="pull">
          <p>Every product is a beginning. Every connection is an opportunity. Every discovery expands what is possible.</p>
          <p><strong>The ecosystem is never finished.</strong></p>
        </blockquote>
        <p className="lede">
          E3D is not defined by a single product, technology, market or model. It is defined by continuous discovery,
          experimentation, creation and evolution, in the open, with autonomy that has to be earned.
        </p>
        <div className="cta-row">
          <Link className="btn" href="/manifesto/">Read the manifesto</Link>
          <Link className="btn ghost" href="/deck/">See the pitch deck</Link>
        </div>
      </section>

      <section className="section wrap" aria-labelledby="family">
        <p className="eyebrow">The ecosystem</p>
        <h2 id="family">AI products and open-source tools, from first step to toolkit.</h2>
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
