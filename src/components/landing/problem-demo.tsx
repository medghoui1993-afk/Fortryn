"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { appName, plural, type AppKey } from "@/lib/landing-art";
import { AppBadge, Logo } from "./bits";
import { useReducedMotion } from "./use-browser";

type T = Dictionary["landing"];

/*
 * Problem section: one phone, three ways to quiet WhatsApp. Pick a way and see what happens
 * to the whole phone. It cycles by itself until the visitor taps a tab.
 */
const TILES: AppKey[] = ["wa", "yt", "mp", "ig"];
// Which tiles keep the internet, per way: internet off, Do Not Disturb, Fortryn.
const ONLINE = [
  [false, false, false, false],
  [true, true, true, true],
  [false, true, true, true],
];
const WIFI_OFF =
  "M22.99 9C19.15 5.16 13.8 3.76 8.84 4.78l2.52 2.52c3.47-.17 6.99 1.05 9.63 3.7l2-2zM18.99 13c-1.29-1.29-2.84-2.13-4.49-2.56l3.53 3.53.96-.97zM2 3.05 5.07 6.1C3.6 6.82 2.22 7.78 1 9l1.99 2c1.24-1.24 2.67-2.16 4.2-2.77l2.24 2.24C7.81 10.89 6.27 11.73 5 13v.01L6.99 15c1.36-1.36 3.14-2.04 4.92-2.06L18.98 20l1.27-1.26L3.29 1.79 2 3.05zM9 17l3 3 3-3c-1.65-1.66-4.34-1.66-6 0z";
const BELL_OFF =
  "M20 18.7 5.3 4 4 5.3l2.9 2.9A6.9 6.9 0 0 0 6 11v5l-2 2v1h13.7l1 1 1.3-1.3zM12 22a2 2 0 0 0 2-2h-4a2 2 0 0 0 2 2zm6-6.8V11c0-3.1-1.6-5.6-4.5-6.3V4a1.5 1.5 0 0 0-3 0v.7c-.5.1-1 .3-1.4.5z";

export function ProblemDemo({ t, lang }: { t: T; lang: Locale }) {
  const [way, setWay] = useState(2);
  const [auto, setAuto] = useState(true);
  const [msgs, setMsgs] = useState(0);
  const reduce = useReducedMotion();

  // Cycle through the three ways until the visitor picks one.
  useEffect(() => {
    if (!auto || reduce) return;
    const id = setInterval(() => {
      setWay((w) => (w + 1) % 3);
      setMsgs(1);
    }, 4200);
    return () => clearInterval(id);
  }, [auto, reduce]);

  // With Do Not Disturb the messages keep arriving: count them.
  useEffect(() => {
    if (way !== 1) return;
    const id = setInterval(() => setMsgs((m) => Math.min(m + 1, 9)), 700);
    return () => clearInterval(id);
  }, [way]);

  const pick = (w: number) => {
    setAuto(false);
    setWay(w);
    setMsgs(1);
  };

  return (
    <div className="pdemo">
      <div className="pseg" role="tablist" aria-label={t.pTry}>
        {t.cmp.map(([b], w) => (
          <button
            key={b}
            type="button"
            role="tab"
            aria-selected={way === w}
            className={w === 2 ? "me" : ""}
            onClick={() => pick(w)}
          >
            {b}
          </button>
        ))}
      </div>
      <div className="pphone" data-way={way} aria-hidden="true">
        <div className="pscreen">
          <div className="pstat">
            <span>22:30</span>
            <span className="pico">
              {way === 0 && (
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d={WIFI_OFF} />
                </svg>
              )}
              {way === 1 && (
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d={BELL_OFF} />
                </svg>
              )}
              {way === 2 && <Logo id="pd" />}
            </span>
          </div>
          <div className="pgridapps">
            {TILES.map((k, j) => {
              const on = ONLINE[way][j];
              return (
                <span key={k} className={`ptile${on ? "" : " off"}`}>
                  <span className="pbadge">
                    <AppBadge k={k} />
                    {k === "wa" && way === 1 && msgs > 0 && <i className="pcount">{msgs}</i>}
                    {!on && <i className="pmoon" />}
                  </span>
                  <small>{appName(k, lang)}</small>
                </span>
              );
            })}
          </div>
          <p key={way} className={`pnote w${way}`}>
            {way === 1 && msgs > 0 ? plural(t.pMsg, msgs) : t.cmp[way][1]}
          </p>
        </div>
      </div>
      <p className="sr" aria-live="polite">
        {t.cmp[way][0]}: {t.cmp[way][1]}
      </p>
    </div>
  );
}
