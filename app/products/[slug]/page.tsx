import Link from "next/link";
import { notFound } from "next/navigation";

import { Badges } from "@/components/catalog-ui";
import { PRODUCTS, TIERS, bySlug } from "@/content/catalog";
import { buildMetadata } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = bySlug(slug);
  if (!p) return {};
  return buildMetadata({ title: p.name, description: `${p.tagline} ${p.summary}`, path: `/products/${p.slug}/` });
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = bySlug(slug);
  if (!p) notFound();

  return (
    <div className="section wrap">
      <p className="crumbs">
        <Link href="/products/">Products</Link> / {TIERS[p.tier].title}
      </p>
      <Badges product={p} />
      <h1>{p.name}</h1>
      <p className="lede">{p.tagline}</p>
      <p className="prose" style={{ marginTop: 16, maxWidth: "var(--measure)" }}>{p.summary}</p>
      <div className="cta-row">
        {p.live ? <a className="btn" href={p.live.url}>{p.live.label}</a> : null}
        {p.docs ? <a className="btn ghost" href={p.docs.url}>{p.docs.label}</a> : null}
        {p.repo ? <a className="btn ghost" href={p.repo}>View on GitHub</a> : null}
      </div>

      <div className="facts" style={{ marginTop: 40 }}>
        <section className="panel prose" aria-labelledby="does">
          <h2 id="does">What it does</h2>
          <ul>{p.whatItDoes.map((line) => <li key={line}>{line}</li>)}</ul>
          {p.caveat ? <p className="caveat" style={{ marginTop: 16 }}>{p.caveat}</p> : null}
        </section>
        <aside className="panel" aria-labelledby="related">
          <h2 id="related">How it fits</h2>
          {p.relations.length === 0 ? (
            <p>A standalone part of the E3D family.</p>
          ) : (
            <ul>
              {p.relations.map((r) => {
                const other = bySlug(r.slug);
                return (
                  <li key={r.slug}>
                    {other ? <Link href={`/products/${other.slug}/`}>{other.name}</Link> : r.slug}: {r.note}
                  </li>
                );
              })}
            </ul>
          )}
        </aside>
      </div>
    </div>
  );
}
