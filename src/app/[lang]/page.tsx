import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { LanguageSwitcher } from "@/components/language-switcher";
import { PhoneMock } from "@/components/phone-mock";
import {
  CheckIcon,
  EyeIcon,
  InfoIcon,
  LogoMark,
  NetworkIcon,
  PlayIcon,
  ShieldCheckIcon,
  SparkIcon,
  XIcon,
} from "@/components/icons";

const pillarIcons = [NetworkIcon, EyeIcon, ShieldCheckIcon, SparkIcon];

function SectionHeading({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-sm font-semibold tracking-wide text-accent">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{title}</h2>
      {subtitle && <p className="mt-4 text-lg leading-relaxed text-pretty text-muted">{subtitle}</p>}
    </div>
  );
}

function Section({ id, children, muted }: { id: string; children: ReactNode; muted?: boolean }) {
  return (
    <section id={id} className={`py-20 sm:py-28 ${muted ? "bg-surface-muted/60" : ""}`}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">{children}</div>
    </section>
  );
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = await getDictionary(lang);

  const navLinks = [
    ["features", t.nav.features],
    ["how-it-works", t.nav.honesty],
    ["security", t.nav.security],
    ["plans", t.nav.plans],
    ["faq", t.nav.faq],
  ] as const;

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-border/70 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          <a href={`/${lang}`} className="flex items-center gap-2 text-lg font-semibold tracking-tight">
            <LogoMark className="size-7" />
            Fortryn
          </a>
          <nav className="hidden items-center gap-7 text-sm text-muted md:flex">
            {navLinks.map(([id, label]) => (
              <a key={id} href={`#${id}`} className="transition-colors hover:text-foreground">
                {label}
              </a>
            ))}
          </nav>
          <LanguageSwitcher current={lang} label={t.nav.language} />
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pt-16 pb-20 sm:px-8 lg:grid-cols-[1.15fr_1fr] lg:pt-24 lg:pb-28">
            <div className="text-center lg:text-start">
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-muted">
                <span className="size-1.5 rounded-full bg-accent" />
                {t.hero.badge}
              </span>
              <h1 className="mt-6 text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
                {t.hero.title}
              </h1>
              <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-pretty text-muted lg:mx-0">
                {t.hero.subtitle}
              </p>
              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
                <span
                  aria-disabled="true"
                  className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background"
                >
                  <PlayIcon className="size-4" />
                  {t.hero.primary}
                </span>
                <a
                  href="#how-it-works"
                  className="inline-flex items-center rounded-full border border-border bg-surface px-6 py-3 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
                >
                  {t.hero.secondary}
                </a>
              </div>
              <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted lg:justify-start">
                {t.hero.trust.map((item) => (
                  <li key={item} className="flex items-center gap-1.5">
                    <CheckIcon className="size-4 text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <PhoneMock dict={t.mock} />
          </div>
        </section>

        {/* Pillars */}
        <Section id="features" muted>
          <SectionHeading eyebrow={t.pillars.eyebrow} title={t.pillars.title} />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.pillars.items.map((item, i) => {
              const Icon = pillarIcons[i];
              return (
                <article key={item.title} className="rounded-2xl border border-border bg-surface p-6">
                  <span className="grid size-11 place-items-center rounded-xl bg-accent-soft text-accent">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{item.body}</p>
                </article>
              );
            })}
          </div>
        </Section>

        {/* Honesty */}
        <Section id="how-it-works">
          <SectionHeading eyebrow={t.honesty.eyebrow} title={t.honesty.title} subtitle={t.honesty.subtitle} />
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-border bg-surface p-7">
              <h3 className="text-lg font-semibold">{t.honesty.doesTitle}</h3>
              <ul className="mt-5 space-y-4">
                {t.honesty.does.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-accent-soft text-accent">
                      <CheckIcon className="size-3.5" />
                    </span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-border bg-surface p-7">
              <h3 className="text-lg font-semibold">{t.honesty.doesntTitle}</h3>
              <ul className="mt-5 space-y-4">
                {t.honesty.doesnt.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-surface-muted text-muted">
                      <XIcon className="size-3.5" />
                    </span>
                    <span className="leading-relaxed text-muted">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        {/* Security */}
        <Section id="security" muted>
          <SectionHeading eyebrow={t.security.eyebrow} title={t.security.title} subtitle={t.security.subtitle} />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {t.security.checks.map((check) => (
              <article key={check.title} className="rounded-2xl border border-border bg-surface p-6">
                <h3 className="flex items-center gap-2 font-semibold">
                  <ShieldCheckIcon className="size-5 text-accent" />
                  {check.title}
                </h3>
                <p className="mt-2 leading-relaxed text-muted">{check.body}</p>
              </article>
            ))}
          </div>
          <p className="mx-auto mt-8 flex max-w-2xl items-start gap-3 rounded-2xl bg-warn-soft px-5 py-4 text-sm leading-relaxed">
            <InfoIcon className="mt-0.5 size-5 shrink-0 text-warn" />
            {t.security.note}
          </p>
        </Section>

        {/* Plans */}
        <Section id="plans">
          <SectionHeading eyebrow={t.plans.eyebrow} title={t.plans.title} subtitle={t.plans.subtitle} />
          <div className="mx-auto mt-14 max-w-3xl overflow-x-auto rounded-2xl border border-border bg-surface">
            <table className="w-full text-start text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th scope="col" className="px-5 py-4 text-start font-medium text-muted">
                    {t.plans.feature}
                  </th>
                  <th scope="col" className="px-5 py-4 text-start text-base font-semibold">
                    {t.plans.free}
                  </th>
                  <th scope="col" className="px-5 py-4 text-start text-base font-semibold text-accent">
                    {t.plans.pro}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {t.plans.rows.map((row) => (
                  <tr key={row.feature}>
                    <th scope="row" className="px-5 py-3.5 text-start font-medium">
                      {row.feature}
                    </th>
                    <td className="px-5 py-3.5 text-muted">{row.free}</td>
                    <td className="px-5 py-3.5">{row.pro}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mx-auto mt-6 max-w-3xl text-center text-sm leading-relaxed text-muted">{t.plans.adsNote}</p>
        </Section>

        {/* FAQ */}
        <Section id="faq" muted>
          <SectionHeading eyebrow={t.faq.eyebrow} title={t.faq.title} />
          <div className="mx-auto mt-12 max-w-3xl space-y-3">
            {t.faq.items.map((item) => (
              <details key={item.q} className="group rounded-2xl border border-border bg-surface px-6 py-5">
                <summary className="flex cursor-pointer items-center justify-between gap-4 font-medium">
                  {item.q}
                  <span className="text-xl leading-none text-muted transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 leading-relaxed text-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </Section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-5 py-12 text-center sm:px-8">
          <span className="flex items-center gap-2 font-semibold">
            <LogoMark className="size-6" />
            Fortryn
          </span>
          <p className="text-muted">{t.footer.tagline}</p>
          <p className="text-sm text-muted">{t.footer.principles}</p>
          <p className="text-xs text-muted">{t.footer.rights}</p>
        </div>
      </footer>
    </>
  );
}
