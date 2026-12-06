"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { useReducedMotion } from "./use-browser";
import { MOMENT_KEYS, iconInner, iconVars, sceneSvg } from "@/lib/landing-art";

const replay = (el: Element | null) => {
  if (!el) return;
  el.classList.remove("play");
  void (el as HTMLElement).offsetWidth;
  el.classList.add("play");
};

export function Moments({ t, lang, rtl }: { t: Dictionary["landing"]; lang: Locale; rtl: boolean }) {
  const [act, setAct] = useState(0);
  const [manual, setManual] = useState(false);
  const [hover, setHover] = useState(false);
  const [visible, setVisible] = useState(false);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduce || manual || hover || !visible) return;
    const id = setInterval(() => setAct((n) => (n + 1) % MOMENT_KEYS.length), 4200);
    return () => clearInterval(id);
  }, [reduce, manual, hover, visible]);

  // Replay the selected tab's icon animation.
  useEffect(() => {
    replay(tabs.current[act]?.querySelector(".ic") ?? null);
  }, [act]);

  const choose = (n: number, focus = false) => {
    setManual(true);
    setAct(n);
    if (focus) tabs.current[n]?.focus();
  };

  const k = MOMENT_KEYS[act];

  return (
    <section
      ref={ref}
      className="band moments"
      id="moments"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setHover(false)}
    >
      <div className="in">
        <h2>{t.mH}</h2>
        <div className="mgrid">
          <div className="tabs" role="tablist">
            {MOMENT_KEYS.map((key, n) => {
              const m = t.mom[key];
              const on = n === act;
              return (
                <button
                  key={key}
                  ref={(el) => {
                    tabs.current[n] = el;
                  }}
                  type="button"
                  className="tab"
                  role="tab"
                  id={`tab-${key}`}
                  aria-controls="moment-scene"
                  aria-selected={on}
                  tabIndex={on ? 0 : -1}
                  style={iconVars(key)}
                  onClick={() => choose(n)}
                  onPointerEnter={(e) => {
                    if (e.pointerType === "mouse") replay(e.currentTarget.querySelector(".ic"));
                  }}
                  onKeyDown={(e) => {
                    const dir = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
                    if (!dir) return;
                    e.preventDefault();
                    choose((act + dir + MOMENT_KEYS.length) % MOMENT_KEYS.length, true);
                  }}
                >
                  <span
                    className={`ic${on ? " off" : ""}`}
                    aria-hidden="true"
                    dangerouslySetInnerHTML={{ __html: iconInner(key, true) }}
                  />
                  <b>{m[1]}</b>
                  <span className="chip">{m[0]}</span>
                  <p>{m[2]}</p>
                </button>
              );
            })}
          </div>
          <div
            key={k}
            className="scenebox"
            id="moment-scene"
            role="tabpanel"
            aria-labelledby={`tab-${k}`}
            dangerouslySetInnerHTML={{ __html: sceneSvg(k, lang, t.mom[k], rtl) }}
          />
        </div>
      </div>
    </section>
  );
}
