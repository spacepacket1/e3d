import Link from "next/link";

export default function NotFound() {
  return (
    <div className="section wrap">
      <p className="eyebrow">404</p>
      <h1>That page isn't here.</h1>
      <p className="lede">
        If you were looking for the crypto app, it has moved to <a href="https://crypto.e3d.ai">crypto.e3d.ai</a>.
      </p>
      <div className="cta-row">
        <Link className="btn" href="/">E3D home</Link>
        <Link className="btn ghost" href="/products/">All products</Link>
      </div>
    </div>
  );
}
