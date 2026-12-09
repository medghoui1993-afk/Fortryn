import type { CSSProperties } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { APPS, appName, glyphSvg, iconVars, type AppKey } from "@/lib/landing-art";
import { Icon } from "./bits";

type T = Dictionary["landing"];

const NOISY: AppKey[] = ["tt", "yt", "ig", "fb", "sc", "xx", "wa"];

export function NoisyApps({ t, lang }: { t: T; lang: Locale }) {
  return (
    <section className="band noisy">
      <div className="in">
        <h2>{t.apH}</h2>
        <p className="lede">{t.apB}</p>
        <ul className="napps">
          {NOISY.map((k, n) => (
            <li key={k} style={{ "--n": n } as CSSProperties}>
              <span
                className="nt"
                style={{ "--b": APPS[k][1] } as CSSProperties}
                aria-hidden="true"
                dangerouslySetInnerHTML={{ __html: glyphSvg(k) }}
              />
              <b>{appName(k, lang)}</b>
              <span className="sw" aria-hidden="true">
                <span className="k" />
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* Faint, slow background art for each benefit card. */
const PILLAR_ART = [
  // calm: moon and twinkling stars
  '<path class="pa-moon" d="M150 40a46 46 0 1 1-44 60 38 38 0 0 0 44-60Z"/><path class="pa-tw" d="M70 34l3 7 7 3-7 3-3 7-3-7-7-3 7-3Z"/><path class="pa-tw t2" d="M182 120l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z"/><path class="pa-tw t3" d="M96 128l2 4 4 2-4 2-2 4-2-4-4-2 4-2Z"/>',
  // time: a clock with moving hands
  '<circle cx="130" cy="86" r="58" class="pa-ring"/><g class="pa-ticks"><path d="M130 34v10M130 128v10M78 86h10M172 86h10"/></g><path class="pa-hand pa-min" d="M130 86V44"/><path class="pa-hand pa-hr" d="M130 86h26"/><circle cx="130" cy="86" r="5" class="pa-dot"/>',
  // money: coins drifting up
  '<g class="pa-coin"><circle cx="70" cy="140" r="16"/><circle cx="70" cy="140" r="9" class="pa-in"/></g><g class="pa-coin c2"><circle cx="130" cy="150" r="20"/><circle cx="130" cy="150" r="12" class="pa-in"/></g><g class="pa-coin c3"><circle cx="180" cy="135" r="13"/><circle cx="180" cy="135" r="7" class="pa-in"/></g>',
  // privacy: a shield with rings
  '<circle cx="130" cy="86" r="34" class="pa-wave"/><circle cx="130" cy="86" r="34" class="pa-wave w2"/><path class="pa-shield" d="M130 54l28 10v20c0 18-12 30-28 36-16-6-28-18-28-36V64Z"/><path class="pa-check" d="M118 86l8 8 16-17"/>',
];
const PILLAR_ICON = ["sleep", "focus", "data", "privacy"] as const;

export function Pillars({ t }: { t: T }) {
  return (
    <section className="band pillars">
      <div className="in">
        <h2>{t.pilH}</h2>
        <div className="pgrid">
          {t.pil.map(([b, p], n) => (
            <div key={b} className="pcard" style={iconVars(PILLAR_ICON[n])}>
              <svg className="part" viewBox="0 0 220 180" aria-hidden="true" dangerouslySetInnerHTML={{ __html: PILLAR_ART[n] }} />
              <Icon k={PILLAR_ICON[n]} />
              <b>{b}</b>
              <p>{p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Vision({ t }: { t: T }) {
  return (
    <section className="band vision" id="vision">
      <div className="in split">
        <div>
          <h2>{t.vH}</h2>
          <p className="lede">{t.vB}</p>
        </div>
        <ul className="vlist">
          {t.vL.map(([b, p]) => (
            <li key={b}>
              <b>{b}</b>
              <p>{p}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
