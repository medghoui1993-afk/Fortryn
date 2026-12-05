import type { Dictionary } from "@/i18n/dictionaries/en";
import { LogoMark } from "./icons";

// [wifiAllowed, mobileAllowed] per sample app.
const sampleRules: [boolean, boolean][] = [
  [false, false],
  [true, false],
  [false, false],
  [true, true],
  [true, true],
];
const appColors = ["#6d7cf2", "#e0864f", "#d65a8b", "#3c9ad8", "#3fae74"];

function Toggle({ on }: { on: boolean }) {
  return (
    <span
      className={`relative inline-flex h-5 w-9 shrink-0 rounded-full transition-colors ${
        on ? "bg-accent" : "bg-border"
      }`}
    >
      <span
        className={`absolute top-0.5 size-4 rounded-full bg-white shadow transition-all ${
          on ? "start-[1.125rem]" : "start-0.5"
        }`}
      />
    </span>
  );
}

export function PhoneMock({ dict }: { dict: Dictionary["mock"] }) {
  return (
    <div className="relative mx-auto w-full max-w-[19rem]" aria-hidden="true">
      <div className="absolute -inset-8 -z-10 rounded-[3rem] bg-accent/15 blur-3xl" />
      <div className="rounded-[2.5rem] border border-border bg-surface p-3 shadow-2xl shadow-black/10">
        <div className="overflow-hidden rounded-[2rem] bg-background">
          <div className="flex items-center justify-between px-5 pt-4 pb-2 text-[0.7rem] text-muted">
            <span>9:41</span>
            <span className="h-1.5 w-12 rounded-full bg-border" />
            <span>100%</span>
          </div>

          <div className="mx-4 mt-2 rounded-2xl bg-accent-soft p-4">
            <div className="flex items-center gap-3">
              <LogoMark className="size-9" />
              <div>
                <p className="flex items-center gap-2 text-sm font-semibold text-foreground">
                  <span className="size-2 rounded-full bg-accent" />
                  {dict.status}
                </p>
                <p className="text-xs text-muted">{dict.statusDetail}</p>
              </div>
            </div>
            <p className="mt-3 text-xs font-medium text-accent-strong">{dict.summary}</p>
          </div>

          <div className="px-4 pt-4 pb-5">
            <div className="mb-2 flex items-center justify-between px-1 text-[0.7rem] font-medium text-muted">
              <span>{dict.appsTitle}</span>
              <span className="flex gap-3">
                <span className="w-9 text-center">{dict.wifi}</span>
                <span className="w-9 text-center">{dict.mobile}</span>
              </span>
            </div>
            <ul className="divide-y divide-border rounded-2xl border border-border bg-surface">
              {dict.apps.map((name, i) => {
                const [wifi, mobile] = sampleRules[i] ?? [true, true];
                return (
                  <li key={name} className="flex items-center gap-3 px-3 py-2.5">
                    <span
                      className="grid size-8 shrink-0 place-items-center rounded-lg text-xs font-bold text-white"
                      style={{ background: appColors[i % appColors.length] }}
                    >
                      {name.slice(0, 1)}
                    </span>
                    <span className="flex-1 truncate text-sm text-foreground">{name}</span>
                    <span className="flex gap-3">
                      <Toggle on={wifi} />
                      <Toggle on={mobile} />
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
