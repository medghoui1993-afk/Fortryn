import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { CONTACT_EMAIL, type LegalDoc } from "@/i18n/legal";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { CheckIcon, InfoIcon } from "@/components/icons";

/** Renders text, turning the contact address into a mailto link. */
function WithEmail({ text }: { text: string }) {
  const parts = text.split(CONTACT_EMAIL);
  return parts.map((part, i) => (
    <span key={i}>
      {part}
      {i < parts.length - 1 && (
        <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-accent underline underline-offset-4" dir="ltr">
          {CONTACT_EMAIL}
        </a>
      )}
    </span>
  ));
}

/** Privacy policy and terms of use share this layout. */
export function LegalPage({
  lang,
  t,
  doc,
  path,
}: {
  lang: Locale;
  t: Dictionary;
  doc: LegalDoc;
  path: string;
}) {
  return (
    <>
      <div className="lp">
        <SiteHeader lang={lang} nav={t.nav} path={path} />
      </div>

      <main className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-20">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{doc.title}</h1>
        <p className="mt-3 text-sm text-muted">{doc.updated}</p>

        {doc.status && (
          <p className="mt-8 flex items-start gap-3 rounded-2xl bg-warn-soft px-5 py-4 text-sm leading-relaxed">
            <InfoIcon className="mt-0.5 size-5 shrink-0 text-warn" />
            {doc.status}
          </p>
        )}

        <div className="mt-8 rounded-2xl border border-border bg-surface p-6 sm:p-7">
          <h2 className="text-lg font-semibold">{doc.summaryTitle}</h2>
          <ul className="mt-4 space-y-3">
            {doc.summary.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-accent-soft text-accent">
                  <CheckIcon className="size-3.5" />
                </span>
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-labelledby="toc" className="mt-10">
          <h2 id="toc" className="text-sm font-semibold text-muted">
            {doc.tocTitle}
          </h2>
          <ol className="mt-3 grid gap-x-6 gap-y-1.5 text-sm sm:grid-cols-2">
            {doc.sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className="text-muted hover:text-accent">
                  {section.heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-12 space-y-12">
          {doc.sections.map((section) => (
            <section key={section.id} id={section.id}>
              <h2 className="text-2xl font-semibold tracking-tight">{section.heading}</h2>
              {section.paragraphs?.map((p) => (
                <p key={p} className="mt-4 leading-relaxed text-muted">
                  <WithEmail text={p} />
                </p>
              ))}
              {section.bullets && (
                <ul className="mt-4 list-disc space-y-2 ps-5 leading-relaxed text-muted marker:text-accent">
                  {section.bullets.map((b) => (
                    <li key={b}>
                      <WithEmail text={b} />
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </main>

      <div className="lp">
        <SiteFooter lang={lang} footer={t.footer} />
      </div>
    </>
  );
}
