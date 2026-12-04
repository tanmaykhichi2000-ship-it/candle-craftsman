/* eslint-disable @next/next/no-img-element -- the owner's logo is shown exactly as uploaded */
import { Mark } from "./Logo";

/** The uploaded logo, untouched; until there is one, a clearly temporary demo logo. */
export default function Brand({ logo }: { logo: string }) {
  if (logo) return <img className="brandmark brandmark--image" src={logo} alt="Candle Craftsman" />;
  return (
    <span className="brandmark">
      <Mark className="brandmark__mark" flame="var(--bronze)" />
      <span className="brandmark__name">Candle Craftsman</span>
    </span>
  );
}
