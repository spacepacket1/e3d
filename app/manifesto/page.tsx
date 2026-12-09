import Link from "next/link";

import { Inline } from "@/components/inline";
import { EcosystemMap } from "@/components/visuals";
import { MANIFESTO } from "@/content/manifesto";
import { buildMetadata } from "@/lib/site";

export const metadata = buildMetadata({
  title: "The E3D Manifesto",
  description:
    "An ever-evolving ecosystem of intelligence: why E3D is built as an open, composable ecosystem, and why autonomy must be earned.",
  path: "/manifesto/",
});

export default function ManifestoPage() {
  return (
    <div className="section wrap manifesto">
      <p className="eyebrow">Manifesto</p>
      <h1>The E3D Manifesto</h1>
      <p className="lede">An ever-evolving ecosystem of intelligence. Build. Connect. Discover. Evolve.</p>

      <EcosystemMap />

      <nav className="toc" aria-label="Manifesto sections">
        <ol>
          {MANIFESTO.map((s) => (
            <li key={s.n}><a href={`#s${s.n}`}>{s.title}</a></li>
          ))}
        </ol>
      </nav>

      <div className="prose">
        {MANIFESTO.map((s) => (
          <section key={s.n} id={`s${s.n}`} className="m-section" aria-labelledby={`s${s.n}-h`}>
            <p className="eyebrow">{String(s.n).padStart(2, "0")}</p>
            <h2 id={`s${s.n}-h`}>{s.title}</h2>
            <div className="stack">
              {s.blocks.map((b, i) =>
                b.t === "ul" ? (
                  <ul key={i}>{b.items.map((it) => <li key={it}><Inline text={it} /></li>)}</ul>
                ) : (
                  <p key={i}><Inline text={b.text} /></p>
                ),
              )}
            </div>
          </section>
        ))}
      </div>

      <div className="cta-row">
        <a className="btn" href="https://pilot.e3d.ai">Start with E3D Pilot</a>
        <Link className="btn ghost" href="/deck/">See the pitch deck</Link>
        <Link className="btn ghost" href="/products/">Explore the products</Link>
        <a className="btn ghost" href="https://github.com/spacepacket1">Browse the open source</a>
      </div>
    </div>
  );
}
