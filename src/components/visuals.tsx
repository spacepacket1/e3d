/** The spinning E3D brain: muted, looping, decorative. Reduced-motion users get the still poster (see globals.css). */
export function BrainSpin() {
  return (
    <div className="brain" aria-hidden="true">
      <video autoPlay loop muted playsInline preload="auto" poster="/media/brain-poster.jpg" width={560} height={480} tabIndex={-1}>
        <source src="/media/brain-spin.webm" type="video/webm" />
        <source src="/media/brain-spin.mp4" type="video/mp4" />
      </video>
    </div>
  );
}

const MAP_ALT =
  "Conceptual map of the E3D ecosystem: people and external innovation feed a continuous discover, connect, reason, build, evaluate, and learn cycle, which produces reusable capabilities and new products.";

export function EcosystemMap() {
  return (
    <figure className="eco-map">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/e3d-ecosystem.svg" alt={MAP_ALT} width={1200} height={760} loading="lazy" />
      <figcaption className="note">
        A conceptual map of compounding capabilities, not a literal runtime dependency diagram or a financial projection.
      </figcaption>
    </figure>
  );
}
