import Link from "next/link";

import { COMPANY_URL, buildMetadata } from "@/lib/site";

export const metadata = buildMetadata({
  title: "About",
  description: "E3D is the products brand of FutCo: AI products and open-source tools, led by Pilot.",
  path: "/about/",
});

export default function AboutPage() {
  return (
    <div className="section wrap prose">
      <p className="eyebrow">About</p>
      <h1>AI proposes. Code enforces. People decide.</h1>
      <div className="stack" style={{ marginTop: 24 }}>
        <p>
          E3D is an ever-evolving ecosystem of intelligence. Read <Link href="/manifesto/">the manifesto</Link> for the
          philosophy behind it; E3D Pilot is its featured product, not the whole of it.
        </p>
        <p>
          E3D is the products brand of <a href={COMPANY_URL}>FutCo</a>. We build AI systems that can be trusted with
          real work: multi-model reasoning, evidence-backed decisions, persistent memory and on-chain intelligence.
        </p>
        <p>
          We build in the open and run the products ourselves. Each product names what goes in and what comes out,
          and most have open code behind them. Most of the open-source projects are MIT licensed; E3D-Connect is AGPL-3.0.
        </p>
        <p>
          For the company, consulting and the wider set of projects, visit <a href={COMPANY_URL}>futco.ai</a>.
        </p>
      </div>
    </div>
  );
}
