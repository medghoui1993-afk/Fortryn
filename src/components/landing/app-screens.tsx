"use client";

import { useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { appName, plural, type AppKey } from "@/lib/landing-art";
import { AppBadge, Logo } from "./bits";

/*
 * The three screens in "three steps" copy the real Android app: its welcome page, its home
 * list and its hours sheet, with the app's own words (dictionary key `ui`) and icons.
 */
type T = Dictionary["landing"];

const WIFI_OFF =
  "M22.99 9C19.15 5.16 13.8 3.76 8.84 4.78l2.52 2.52c3.47-.17 6.99 1.05 9.63 3.7l2-2zM18.99 13c-1.29-1.29-2.84-2.13-4.49-2.56l3.53 3.53.96-.97zM2 3.05 5.07 6.1C3.6 6.82 2.22 7.78 1 9l1.99 2c1.24-1.24 2.67-2.16 4.2-2.77l2.24 2.24C7.81 10.89 6.27 11.73 5 13v.01L6.99 15c1.36-1.36 3.14-2.04 4.92-2.06L18.98 20l1.27-1.26L3.29 1.79 2 3.05zM9 17l3 3 3-3c-1.65-1.66-4.34-1.66-6 0z";
const SIGNAL_OFF = "M21 1l-8.59 8.59L21 18.18V1zM4.77 4.5 3.5 5.77l6.36 6.36L1 21h17.73l2 2L22 21.73 4.77 4.5z";
const GEAR =
  "M10.3 3.2h3.4l.5 2.4a7 7 0 0 1 1.9 1.1l2.3-.8 1.7 2.9-1.8 1.6a7 7 0 0 1 0 2.2l1.8 1.6-1.7 2.9-2.3-.8a7 7 0 0 1-1.9 1.1l-.5 2.4h-3.4l-.5-2.4a7 7 0 0 1-1.9-1.1l-2.3.8-1.7-2.9 1.8-1.6a7 7 0 0 1 0-2.2L3.9 8.8l1.7-2.9 2.3.8a7 7 0 0 1 1.9-1.1z";

function Clock({ filled }: { filled?: boolean }) {
  return (
    <span className={`aclock${filled ? " on" : ""}`} aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7.5V12l3 2" />
      </svg>
    </span>
  );
}

function Switch({ on, onClick, label }: { on: boolean; onClick?: () => void; label?: string }) {
  if (!onClick)
    return (
      <span className="sw" data-on={on} aria-hidden="true">
        <span className="k" />
      </span>
    );
  return (
    <button type="button" className="sw" role="switch" aria-checked={on} aria-label={label} onClick={onClick}>
      <span className="k" />
    </button>
  );
}

export function WelcomeScreen({ t }: { t: T }) {
  return (
    <div className="mscreen awelcome">
      <span className="afloat">
        <Logo id="st" />
      </span>
      <span className="awt">{t.ui.wT}</span>
      <span className="awb">{t.ui.wB}</span>
      <span className="abtn" aria-hidden="true">
        {t.ui.wCta}
      </span>
    </div>
  );
}

const HOME_ROWS: AppKey[] = ["wa", "ig", "yt", "mp"];

export function HomeScreenMock({ t, lang }: { t: T; lang: Locale }) {
  const [off, setOff] = useState<AppKey[]>(["wa", "ig"]);
  const toggle = (k: AppKey) => setOff((o) => (o.includes(k) ? o.filter((x) => x !== k) : [...o, k]));
  return (
    <div className="mscreen ahome">
      <div className="ahead">
        <b>Fortryn</b>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
          <path d={GEAR} />
          <circle cx="12" cy="12" r="3" />
        </svg>
      </div>
      <div className="acard">
        <Switch on />
        <span>
          <b>{t.ui.on}</b>
          <small aria-live="polite">{plural(t.cnt, off.length)}</small>
        </span>
      </div>
      <div className="acols" aria-hidden="true">
        <span>{t.ui.colS}</span>
        <span>{t.ui.colN}</span>
      </div>
      {HOME_ROWS.map((k) => {
        const isOff = off.includes(k);
        const name = appName(k, lang);
        return (
          <div key={k} className="arow">
            <AppBadge k={k} />
            <span className="aname">
              <b>{name}</b>
              {isOff && (
                <span className="aoff" aria-label={t.ui.offline}>
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d={WIFI_OFF} />
                  </svg>
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d={SIGNAL_OFF} />
                  </svg>
                </span>
              )}
            </span>
            <Clock filled={k === "wa"} />
            <Switch on={!isOff} onClick={() => toggle(k)} label={name} />
          </div>
        );
      })}
    </div>
  );
}

export function ScheduleMock({ t, lang }: { t: T; lang: Locale }) {
  const name = appName("wa", lang);
  return (
    <div className="mscreen asched">
      <div className="ascrim" aria-hidden="true">
        <div className="arow">
          <AppBadge k="wa" />
          <span className="aname">
            <b>{name}</b>
          </span>
          <Clock filled />
          <Switch on={false} />
        </div>
      </div>
      <div className="asheet">
        <i className="agrip" aria-hidden="true" />
        <b className="ast">{t.ui.sT.replace("{app}", name)}</b>
        <span className="asb">{t.ui.sB}</span>
        <div className="asteps">
          {[
            [t.ui.from, "23:00"],
            [t.ui.to, "07:00"],
          ].map(([l, v]) => (
            <span key={l} className="astep">
              <small>{l}</small>
              <span>
                <i aria-hidden="true">−</i>
                <b dir="ltr">{v}</b>
                <i aria-hidden="true">+</i>
              </span>
            </span>
          ))}
        </div>
        <span className="atot">{t.ui.total}</span>
        <span className="abtn" aria-hidden="true">
          {t.ui.save}
        </span>
      </div>
    </div>
  );
}
