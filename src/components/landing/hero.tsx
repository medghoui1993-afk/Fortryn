"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { APPS, PLANE_PATH, glyphSvg, appName, plural, skyInner, type AppKey } from "@/lib/landing-art";
import { AppBadge, Logo, SwitchVisual } from "./bits";
import { useHeroConcept, useReducedMotion } from "./use-browser";

type T = Dictionary["landing"];

const C1 = {
  rows: ["wa", "ig", "yt", "sl", "mp"] as AppKey[],
  off: [["wa", "ig", "yt", "sl"], ["ig", "yt"], ["sl"]] as AppKey[][],
  sky: ["night", "morning", "evening"],
  timers: { wa: "23:00–07:00", sl: "18:00–09:00" } as Partial<Record<AppKey, string>>,
};
const C2 = { rows: ["wa", "yt", "tt", "ig", "mp"] as AppKey[], cycle: ["one", "wa", "yt", "tt", "ig"] as const };

const SKY = skyInner();

function pillWord(k: (typeof C2.cycle)[number], t: T, lang: Locale) {
  if (k === "one") return `<span>${t.pre}${t.one}</span>`;
  return `<span class="badge" style="background-color:${APPS[k][1]}">${glyphSvg(k)}</span><span>${t.pre}${appName(k, lang)}</span>`;
}

export function Hero({ t, lang, ctaHref }: { t: T; lang: Locale; ctaHref: string }) {
  const concept = useHeroConcept();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const [visible, setVisible] = useState(true);
  const reduce = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const shownWord = useRef(0);
  const firstPill = useMemo(() => `<span class="w is-in">${pillWord("one", t, lang)}</span>`, [t, lang]);

  // Pause when the hero is off screen or the tab is hidden.
  useEffect(() => {
    const onVis = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVis);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting && !document.hidden));
    if (heroRef.current) io.observe(heroRef.current);
    return () => {
      document.removeEventListener("visibilitychange", onVis);
      io.disconnect();
    };
  }, []);

  // Advance the scene on a timer.
  useEffect(() => {
    if (paused || hover || reduce || !visible) return;
    const len = concept === 1 ? 3 : C2.cycle.length;
    const id = setInterval(() => setI((n) => (n + 1) % len), concept === 1 ? 3400 : 2400);
    return () => clearInterval(id);
  }, [concept, paused, hover, reduce, visible]);

  // Concept 2: fixed pill width = widest word, so the headline never shifts.
  useEffect(() => {
    if (concept !== 2) return;
    const pill = pillRef.current;
    if (!pill) return;
    const size = () => {
      let max = 0;
      for (const k of C2.cycle) {
        const m = document.createElement("span");
        m.className = "w";
        m.style.cssText = "position:absolute;visibility:hidden;inset:auto;width:max-content";
        m.innerHTML = pillWord(k, t, lang);
        pill.appendChild(m);
        max = Math.max(max, m.getBoundingClientRect().width);
        m.remove();
      }
      pill.style.width = Math.ceil(max + parseFloat(getComputedStyle(pill).fontSize) * 0.5) + "px";
    };
    const h1 = pill.closest("h1");
    const fam = h1 ? getComputedStyle(h1).fontFamily : "sans-serif";
    Promise.all([document.fonts.load(`600 60px ${fam}`, t.one + t.c2a)])
      .catch(() => {})
      .then(() => document.fonts.ready)
      .then(size);
    let rz: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(rz);
      rz = setTimeout(size, 150);
    };
    addEventListener("resize", onResize);
    return () => removeEventListener("resize", onResize);
  }, [concept, t, lang]);

  // Concept 2: roll the next word into the pill.
  useEffect(() => {
    if (concept !== 2 || shownWord.current === i) return;
    const pill = pillRef.current;
    if (!pill) return;
    shownWord.current = i;
    const w = document.createElement("span");
    w.className = "w " + (reduce ? "is-in" : "down");
    w.innerHTML = pillWord(C2.cycle[i], t, lang);
    const old = pill.querySelector(".w.is-in");
    pill.appendChild(w);
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        w.className = "w is-in";
        if (old) {
          old.className = "w up";
          setTimeout(() => old.remove(), 500);
        }
      }),
    );
  }, [i, concept, reduce, t, lang]);

  const c1 = concept === 1;
  // Keep the comma with the pill and move the rest to its own line on phones.
  const c2punct = /^[،,]/.test(t.c2b) ? t.c2b[0] : "";
  const c2rest = t.c2b.slice(c2punct.length).trimStart();
  const word = C2.cycle[i] ?? "one";
  const off: AppKey[] = c1 ? C1.off[i] ?? [] : word === "one" ? ["wa"] : [word];
  const rows = c1 ? C1.rows : C2.rows;
  const clock = c1 ? t.scenes[i][0] : "10:24";

  const mouse = (fn: (v: boolean) => void, v: boolean) => (e: React.PointerEvent) => {
    if (e.pointerType === "mouse") fn(v);
  };

  return (
    <section
      ref={heroRef}
      className="in hero"
      id="hero"
      onPointerEnter={mouse(setHover, true)}
      onPointerLeave={mouse(setHover, false)}
    >
      <div>
        <div className="concept" data-c="1">
          <h1>{t.c1h}</h1>
          <p className="sub">{t.c1s}</p>
          <div className="clockline">
            <span className="clock">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>
              <span>{c1 ? clock : t.scenes[0][0]}</span>
            </span>
            <span className="caption" aria-live="polite">
              <span key={c1 ? i : 0} className="cap-t">
                {t.scenes[c1 ? i : 0][1]}
              </span>
            </span>
          </div>
        </div>
        <div className="concept" data-c="2">
          <h1>
            <span aria-hidden="true">
              {t.c2a}{" "}
              <span className="nw">
                <span className="pill" ref={pillRef} dangerouslySetInnerHTML={{ __html: firstPill }} />
                {c2punct}
              </span>{" "}
              <br className="c2br" />
              {c2rest}
            </span>
            <span className="sr">{t.c2sr}</span>
          </h1>
          <p className="sub">{t.c2s}</p>
        </div>
        <div className="cta">
          <a className="btn btn-p" href={ctaHref}>
            {t.cta1}
          </a>
          <a className="btn btn-g" href="#how">
            {t.cta2}
          </a>
        </div>
        <p className="micro">{t.micro}</p>
        <div className="ctrl">
          <button type="button" onClick={() => setPaused((p) => !p)} aria-label={paused ? t.play : t.pause}>
            {paused ? (
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M7 5l12 7-12 7z" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <rect x="6" y="5" width="4" height="14" rx="1" />
                <rect x="14" y="5" width="4" height="14" rx="1" />
              </svg>
            )}
          </button>
          <span className="ctrl-t">{t.ctrl}</span>
        </div>
      </div>

      <div className="stage" data-sky={c1 ? C1.sky[i] : "day"}>
        <svg viewBox="0 0 600 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true" dangerouslySetInnerHTML={{ __html: SKY }} />
        <div className="phone" aria-hidden="true">
          <div className="screen">
            <div className="status">
              <span>{clock}</span>
              <span className="dots">
                <i />
                <i />
                <i />
              </span>
            </div>
            <div className="apphead">
              <Logo id="hero" />
              <div>
                <b>Fortryn</b>
                <small>{t.active}</small>
              </div>
            </div>
            <div className="count">
              <span>{plural(t.cnt, off.length)}</span>
              <span>{c1 ? t.scenes[i][2] : ""}</span>
            </div>
            <div className="rows">
              {rows.map((id) => {
                const isOff = off.includes(id);
                const tm = c1 ? C1.timers[id] : undefined;
                return (
                  <div key={id} className={`row${isOff ? " is-off" : ""}`}>
                    <AppBadge k={id} />
                    <span className="meta">
                      <b>{appName(id, lang)}</b>
                      <span>
                        {tm && <span className="timer">{tm}</span>}
                        <svg className="plane" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <path d={PLANE_PATH} />
                        </svg>
                      </span>
                    </span>
                    <SwitchVisual on={!isOff} />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
