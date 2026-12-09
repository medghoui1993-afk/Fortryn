import { APPS, glyphSvg, iconInner, iconVars, logoSvg, type AppKey, type IconKey } from "@/lib/landing-art";

export function AppBadge({ k }: { k: AppKey }) {
  return (
    <span className="badge" style={{ backgroundColor: APPS[k][1] }} dangerouslySetInnerHTML={{ __html: glyphSvg(k) }} />
  );
}

export function Icon({ k, badge = false, className = "" }: { k: IconKey; badge?: boolean; className?: string }) {
  return (
    <span
      className={`ic ${className}`.trim()}
      style={iconVars(k)}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: iconInner(k, badge) }}
    />
  );
}

export function Logo({ id, className }: { id: string; className?: string }) {
  return <span className={className} style={{ display: "inline-flex" }} dangerouslySetInnerHTML={{ __html: logoSvg(id) }} />;
}

/** Visual app switch (the knob colour follows its state). */
export function SwitchVisual({ on }: { on: boolean }) {
  return (
    <span className="sw" aria-hidden="true" data-on={on}>
      <span className="k" />
    </span>
  );
}
