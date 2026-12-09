import { notFound } from "next/navigation";
import { dirFor, isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WaitlistForm } from "@/components/waitlist-form";
import { Hero } from "@/components/landing/hero";
import { Moments } from "@/components/landing/moments";
import { ToggleSwitch } from "@/components/landing/toggle-switch";
import { AppBadge, Icon, Logo } from "@/components/landing/bits";
import { SceneArt } from "@/components/landing/scene-art";
import { TrustBackdrop } from "@/components/landing/trust-backdrop";
import { NoisyApps, Pillars, Vision } from "@/components/landing/sections";
import { APPS, CALL_PATH, PERM_PATHS, appName, plural, type AppKey } from "@/lib/landing-art";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = await getDictionary(lang);
  const t = d.landing;
  const rtl = dirFor(lang) === "rtl";

  // Problem section: which of [WhatsApp, YouTube, Maps, Calls] stay online per approach.
  const states = [
    [0, 0, 0, 0],
    [1, 1, 1, 1],
    [0, 1, 1, 1],
  ];
  const minis = ["wa", "yt", "mp", "call"] as const;
  const counts = [4, 2, 1, 1];

  return (
    <div className="lp lp-root">
      <SiteHeader lang={lang} nav={d.nav} />

      <main>
        <Hero t={t} lang={lang} ctaHref="#join" />

        <section className="band has-art room">
          <SceneArt name="apps-orbit" className="at-start at-bottom" />
          <div className="in split">
            <div>
              <h2>{t.pH}</h2>
              <p className="lede">{t.pB}</p>
            </div>
            <div className="cmp">
              {t.cmp.map(([b, p], r) => (
                <div key={b} className={`cmprow${r === 2 ? " me" : ""}`}>
                  <b>{b}</b>
                  <p>{p}</p>
                  <div className="dots4" aria-hidden="true">
                    {minis.map((k, j) => (
                      <span
                        key={k}
                        className={`mini${states[r][j] ? "" : " x"}`}
                        style={{ background: k === "call" ? "#34A853" : APPS[k][1] }}
                      >
                        {k === "call" ? (
                          <svg viewBox="0 0 24 24" fill="#fff">
                            <path d={CALL_PATH} />
                          </svg>
                        ) : (
                          APPS[k][2]
                        )}
                        <i />
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <NoisyApps t={t} lang={lang} />

        <Pillars t={t} />

        <Moments t={t} lang={lang} rtl={rtl} />

        <section className="band" id="how">
          <div className="in">
            <h2>{t.sH}</h2>
            <p className="lede">{t.sSub}</p>
            <div className="steps">
              <div className="step">
                <div className="stepvis">
                  <div className="mphone">
                    <div className="mscreen welcome">
                      <Logo id="st" />
                      <span className="mt">{t.s1t}</span>
                      <span className="mp">{t.s1p}</span>
                      <span className="allow" aria-hidden="true">
                        {t.allow}
                      </span>
                    </div>
                  </div>
                </div>
                <p className="steptxt">
                  <span className="stepnum">1</span>
                  <span>{t.steps[0]}</span>
                </p>
              </div>
              <div className="step">
                <div className="stepvis">
                  <div className="mphone">
                    <div className="mscreen">
                      {(
                        [
                          ["wa", false],
                          ["yt", true],
                          ["ig", true],
                          ["mp", true],
                        ] as [AppKey, boolean][]
                      ).map(([k, on]) => (
                        <div key={k} className="mrow">
                          <AppBadge k={k} />
                          <b>{appName(k, lang)}</b>
                          <ToggleSwitch initial={on} label={appName(k, lang)} />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <p className="steptxt">
                  <span className="stepnum">2</span>
                  <span>{t.steps[1]}</span>
                </p>
              </div>
              <div className="step">
                <div className="stepvis">
                  <div className="mphone">
                    <div className="mscreen">
                      <span className="mt">{t.s3t}</span>
                      <div className="times">
                        <div className="time">
                          {t.from}
                          <b>23:00</b>
                        </div>
                        <div className="time">
                          {t.until}
                          <b>07:00</b>
                        </div>
                      </div>
                      <span className="daychip">{t.every}</span>
                      <div className="appchips">
                        {(["wa", "yt", "ig"] as AppKey[]).map((k) => (
                          <AppBadge key={k} k={k} />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <p className="steptxt">
                  <span className="stepnum">3</span>
                  <span>{t.steps[2]}</span>
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="band" id="data">
          <div className="in split">
            <div>
              <h2>{t.dH}</h2>
              <p className="lede">{t.dB}</p>
            </div>
            <div className="ccard dcard">
              <b className="dbig" dir="ltr">{t.dBig}</b>
              <p>{t.dBigL}</p>
            </div>
          </div>
        </section>

        <section className="band trust has-art" id="privacy">
          <TrustBackdrop />
          <div className="in">
            <h2>{t.tH}</h2>
            <div className="tgrid">
              {t.trust.map(([b, p], n) => (
                <div key={b} className="titem">
                  <Icon k={(["local", "account", "ads", "root"] as const)[n]} />
                  <b>{b}</b>
                  <p>{p}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="band check has-art room">
          <SceneArt name="calm-shield" className="at-start at-bottom" />
          <div className="in split">
            <div>
              <span className="beta">{t.beta}</span>
              <h2>{t.cH}</h2>
              <p className="lede">{t.cB}</p>
            </div>
            <div className="ccard">
              <div className="chead">
                <Icon k="root" />
                <b>{t.cTitle}</b>
                <small>{t.sample}</small>
              </div>
              {t.perms.map((p, n) => (
                <div key={p} className="crow">
                  <span className="ct">
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d={PERM_PATHS[n]} />
                    </svg>
                  </span>
                  <b>{p}</b>
                  <span>{plural(t.apps, counts[n])}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Vision t={t} />

        <section className="band has-art" id="pricing">
          <SceneArt name="app-hours" className="at-end at-bottom" />
          <div className="in">
            <h2>{t.plH}</h2>
            <div className="plans">
              <div className="plan">
                <h3>{t.free}</h3>
                <p className="price">{t.freeP}</p>
                <ul>
                  {t.freeL.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
                <a className="btn btn-g" href="#join">
                  {t.ctaS}
                </a>
              </div>
              <div className="plan pro">
                <h3>{t.pro}</h3>
                <p className="price">{t.proP}</p>
                <div className="prorow">
                  <AppBadge k="wa" />
                  <b>{appName("wa", lang)}</b>
                  <span className="timer">09:00–12:00</span>
                </div>
                <ul>
                  {t.proL.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                  {t.proSoon.map((x) => (
                    <li key={x} className="soon">
                      {x} <span className="soontag">{t.soon}</span>
                    </li>
                  ))}
                </ul>
                <a className="btn btn-p" href="#join">
                  {t.ctaS}
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="band has-art" id="faq">
          <SceneArt name="quiet-headphones" className="at-start at-bottom" />
          <div className="in faq">
            <h2>{t.fH}</h2>
            <div className="qa">
              {t.qa.map(([q, a], n) => (
                <details key={q} open={n === 0}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="band final has-art" id="join">
          <SceneArt name="sleep-schedule" variant="dark" className="at-end at-bottom" />
          <span className="moonc" aria-hidden="true" />
          <div className="in">
            <h2>{t.zH}</h2>
            <p className="lede">{t.zB}</p>
            <WaitlistForm lang={lang} t={d.waitlist} />
          </div>
        </section>
      </main>

      <SiteFooter lang={lang} footer={d.footer} />
    </div>
  );
}
