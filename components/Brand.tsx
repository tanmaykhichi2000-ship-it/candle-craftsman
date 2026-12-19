/* eslint-disable @next/next/no-img-element -- the owner's logo is shown exactly as drawn */

const Bar = ({ white = false }: { white?: boolean }) => (
  <span className={white ? "brandmark brandmark--over" : "brandmark"} aria-hidden={white || undefined}>
    <img className="brandmark__mark" src={`/brand/logo-mark${white ? "-white" : ""}.webp`} width={352} height={226} alt="" />
    <img className="brandmark__word" src={`/brand/logo-wordmark${white ? "-white" : ""}.webp`} width={800} height={57} alt={white ? "" : "Candle Craftsman"} />
  </span>
);

/**
 * The original logo (files made by scripts/logo.cjs). "bar" sets its symbol and name side by side for narrow strips;
 * "overlay" adds the white version for a header that starts on a photograph; "footer" is the full white logo.
 * An image uploaded in Store settings replaces them all.
 */
export default function Brand({ logo, variant = "bar" }: { logo: string; variant?: "bar" | "overlay" | "footer" }) {
  if (logo) return <img className="brandmark brandmark--image" src={logo} alt="Candle Craftsman" />;
  if (variant === "footer") return <img className="brandmark--full" src="/brand/logo-white.webp" width={800} height={399} alt="Candle Craftsman" />;
  return (
    <>
      <Bar />
      {variant === "overlay" && <Bar white />}
    </>
  );
}
