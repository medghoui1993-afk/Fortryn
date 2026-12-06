/*
 * Faint background scenes: the founder's own illustrations (public/art), with the
 * white paper turned transparent. "light" keeps the colours for white sections,
 * "dark" is white ink for the violet bands. Decorative only: hidden from assistive
 * tech and never clickable.
 */
const SIZE: Record<string, [number, number]> = {
  "apps-orbit": [699, 600],
  "calm-shield": [690, 600],
  "app-hours": [669, 600],
  "quiet-headphones": [723, 600],
  "sleep-schedule": [702, 600],
};

export function SceneArt({
  name,
  variant = "light",
  className = "",
}: {
  name: keyof typeof SIZE;
  variant?: "light" | "dark";
  className?: string;
}) {
  const [w, h] = SIZE[name];
  return (
    <div className={`scene scene-${variant} ${className}`.trim()} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element -- decorative, already sized WebP */}
      <img src={`/art/${name}-${variant}.webp`} width={w} height={h} alt="" decoding="async" />
    </div>
  );
}
