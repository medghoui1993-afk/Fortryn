import type { CSSProperties } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { APPS, appName, iconVars, type AppKey } from "@/lib/landing-art";
import { Icon } from "./bits";

type T = Dictionary["landing"];

/* Simple white glyphs drawn for this site, one per app (24×24). */
const GLYPH: Partial<Record<AppKey, string>> = {
  tt: '<path d="M14 3.5v11a3.6 3.6 0 1 1-3.1-3.56" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><path d="M14 3.5c.6 2.5 2.4 4 5 4.2" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>',
  yt: '<rect x="2.5" y="5.5" width="19" height="13" rx="4" fill="#fff"/><path d="M10 9.2l5 2.8-5 2.8z" fill="#E62117"/>',
  ig: '<rect x="4" y="4" width="16" height="16" rx="5" fill="none" stroke="#fff" stroke-width="2"/><circle cx="12" cy="12" r="3.6" fill="none" stroke="#fff" stroke-width="2"/><circle cx="16.6" cy="7.4" r="1.1" fill="#fff"/>',
  fb: '<path d="M13.4 21v-7.2h2.4l.4-2.9h-2.8V9.1c0-.85.3-1.4 1.5-1.4h1.4V5.1a18 18 0 0 0-2.1-.1c-2.1 0-3.5 1.3-3.5 3.6v2.3H8.3v2.9h2.4V21Z" fill="#fff"/>',
  sc: '<path d="M12 3.5c2.9 0 4.8 2.1 4.8 4.8v2.2l1.5-.5c.6 0 .8.8.2 1.1l-1.8.8c.4 1.7 1.7 3 3.4 3.4-.3.7-1.2 1-2.3 1.2l-.4 1.1c-1-.2-2 0-2.9.6a4.6 4.6 0 0 1-5 0c-.9-.6-1.9-.8-2.9-.6l-.4-1.1c-1.1-.2-2-.5-2.3-1.2 1.7-.4 3-1.7 3.4-3.4l-1.8-.8c-.6-.3-.4-1.1.2-1.1l1.5.5V8.3c0-2.7 1.9-4.8 4.8-4.8Z" fill="#fff" stroke="#16151C" stroke-width="1.2" stroke-linejoin="round"/>',
  xx: '<path d="M5.5 4.5l13 15M18.5 4.5l-13 15" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>',
  wa: '<path d="M12 3.6a8.4 8.4 0 0 0-7.3 12.6L3.6 20.4l4.3-1.1A8.4 8.4 0 1 0 12 3.6Z" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round"/><path d="M9.3 8.6c.3-.3.7-.3.9 0l.8 1.4c.1.3 0 .6-.2.8l-.5.4c.5 1 1.3 1.8 2.3 2.3l.4-.5c.2-.2.5-.3.8-.2l1.4.8c.3.2.3.6 0 .9-.6.7-1.6.9-2.5.5a8 8 0 0 1-3.9-3.9c-.4-.9-.2-1.9.5-2.5Z" fill="#fff"/>',
};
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
              <span className="nt" style={{ "--b": APPS[k][1] } as CSSProperties} aria-hidden="true">
                <svg viewBox="0 0 24 24" dangerouslySetInnerHTML={{ __html: GLYPH[k] ?? "" }} />
              </span>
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
