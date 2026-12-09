import Link from "next/link";

import { DECK, DECK_PDF } from "@/content/deck";
import { buildMetadata } from "@/lib/site";

export const metadata = buildMetadata({
  title: "The E3D Ecosystem pitch deck",
  description:
    "A 15-slide overview of the E3D ecosystem: why single-model AI fails, how E3D Pilot keeps the dissent, how humans gate execution, and how the products compound.",
  path: "/deck/",
});

export default function DeckPage() {
  return (
    <div className="section wrap deck">
      <p className="eyebrow">Pitch deck</p>
      <h1>The E3D Ecosystem</h1>
      <p className="lede">
        Fifteen slides on why single-model AI is structurally flawed, how E3D Pilot debates a question and keeps the
        dissent, how humans gate execution, and how each product becomes a building block for the next.
      </p>
      <div className="cta-row">
        <a className="btn" href={DECK_PDF} download>Download the deck (PDF)</a>
        <Link className="btn ghost" href="/manifesto/">Read the manifesto</Link>
      </div>

      <ol className="slides">
        {DECK.map((s, i) => {
          const n = String(i + 1).padStart(2, "0");
          return (
            <li key={n} id={`slide-${n}`}>
              <figure>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/deck/slide-${n}.jpg`}
                  alt={s.alt}
                  width={1344}
                  height={756}
                  loading={i === 0 ? "eager" : "lazy"}
                  decoding="async"
                />
                <figcaption><span>{n}</span> {s.title}</figcaption>
              </figure>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
