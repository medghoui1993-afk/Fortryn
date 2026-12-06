/*
 * Faint background figures: Open Peeps by Pablo Stanley (CC0, openpeeps.com),
 * recoloured in public/peeps. Small props are drawn here in the same line style.
 * Purely decorative: hidden from assistive tech and never clickable.
 */
export type PeepProp = "coffee" | "video" | "sleep";

const PROPS: Record<PeepProp, React.ReactNode> = {
  // a cup of coffee on its saucer, with steam
  coffee: (
    <>
      <path d="M28 52h50v26a22 22 0 0 1-22 22h-6a22 22 0 0 1-22-22Z" className="pf" />
      <path d="M78 60h6a10 10 0 0 1 0 20h-7" />
      <path d="M16 104h74" />
      <path d="M42 40c-6-7 6-11 0-19M58 40c-6-7 6-11 0-19" />
    </>
  ),
  // a phone playing a video: only the app you chose is online
  video: (
    <>
      <rect x="30" y="10" width="60" height="104" rx="12" className="pf" />
      <path d="M52 50v24l20-12Z" className="pl" />
      <path d="M54 22h12" />
    </>
  ),
  // a quiet night
  sleep: (
    <>
      <path d="M62 34h16L62 54h16" />
      <path d="M86 12h12L86 26h12" />
      <path d="M40 64h20L40 90h20" />
    </>
  ),
};

export function Peep({
  name,
  variant = "light",
  prop,
  className = "",
}: {
  name: string;
  variant?: "light" | "dark";
  prop?: PeepProp;
  className?: string;
}) {
  return (
    <div className={`peep peep-${variant} ${className}`.trim()} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element -- decorative SVG, no optimisation needed */}
      <img src={`/peeps/${name}-${variant}.svg`} alt="" decoding="async" />
      {prop && (
        <svg className={`prop prop-${prop}`} viewBox="0 0 120 120">
          {PROPS[prop]}
        </svg>
      )}
    </div>
  );
}
