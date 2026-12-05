const en = {
  meta: {
    title: "Fortryn — Android firewall & privacy, no root",
    description:
      "Choose which apps can reach the internet, understand your connections, and review clear security indicators. A local, no-root firewall for Android.",
  },
  nav: {
    features: "Features",
    honesty: "How it works",
    security: "Security",
    plans: "Plans",
    faq: "FAQ",
    language: "Language",
  },
  hero: {
    badge: "Android · No root required",
    title: "Your apps. Your network. Your control.",
    subtitle:
      "Fortryn is a local firewall for Android. Choose which apps can reach the internet, see what is blocked and what isn't, and review security indicators in plain language.",
    primary: "Coming soon to Google Play",
    waitlistCta: "Join the waitlist",
    secondary: "See what Fortryn does",
    trust: ["No root", "No account", "Data stays on your phone"],
  },
  mock: {
    status: "Firewall active",
    statusDetail: "Local VPN · no remote server",
    appsTitle: "Apps",
    wifi: "Wi-Fi",
    mobile: "Mobile",
    apps: ["Social", "Game", "Shopping", "Browser", "Maps"],
    summary: "3 apps blocked",
  },
  pillars: {
    eyebrow: "Features",
    title: "Four things, done properly",
    items: [
      {
        title: "Network control",
        body: "Allow or block internet per app, separately for Wi-Fi and mobile data. Apply one rule to many apps at once.",
      },
      {
        title: "Privacy insight",
        body: "See which apps connect, when, and which rule applied — with technical details only when you ask for them.",
      },
      {
        title: "Security assessment",
        body: "Review sensitive permissions, accessibility services, device admins and known stalkerware indicators.",
      },
      {
        title: "Smart automation",
        body: "Profiles like Work, Sleep and Gaming, so you don't have to change dozens of apps by hand every time.",
      },
    ],
  },
  honesty: {
    eyebrow: "How it works",
    title: "Honest by design",
    subtitle:
      "Fortryn uses Android's built-in VPN service to filter traffic on your device. Here is exactly what that means.",
    doesTitle: "What Fortryn does",
    does: [
      "Filters app traffic locally — nothing is routed to a remote server",
      "Shows a clear status: active, paused, needs attention or conflicting VPN",
      "Tells you when a rule could not be applied, and why",
      "Keeps rules, logs and scan results on your device by default",
    ],
    doesntTitle: "What Fortryn won't claim",
    doesnt: [
      "It can't run at the same time as another VPN — Android allows one active VPN",
      "It doesn't decrypt HTTPS or read the content of your messages",
      "It isn't a full antivirus, and it never says your phone is \"100% safe\"",
      "It doesn't need root or accessibility control over other apps",
    ],
  },
  security: {
    eyebrow: "Security assessment",
    title: "Indicators, not verdicts",
    subtitle:
      "Every finding explains why it matters, what was checked, and what could not be checked. Nothing is deleted or revoked automatically.",
    checks: [
      { title: "Known stalkerware", body: "Package and signature matched against a trusted, regularly updated list." },
      { title: "Sensitive permissions", body: "Location, camera, microphone, SMS, contacts — and which apps hold them." },
      { title: "Accessibility services", body: "Enabled services and what they are able to do, without assuming bad intent." },
      { title: "Device admin", body: "Apps with admin or owner rights, and what that allows them to control." },
      { title: "Special access", body: "Notification access, draw over apps and usage access, in context." },
      { title: "Install source", body: "Sideloaded or hidden apps worth a second look." },
    ],
    note: "A match is a signal to review. No match does not mean your phone is clean.",
  },
  plans: {
    eyebrow: "Plans",
    title: "Core protection stays free",
    subtitle: "Pro adds advanced control and removes ads. Pricing will be announced at launch.",
    feature: "Feature",
    free: "Free",
    pro: "Pro",
    rows: [
      { feature: "Per-app firewall", free: "Included", pro: "Included" },
      { feature: "Wi-Fi / mobile rules", free: "Included", pro: "Included" },
      { feature: "Diagnostics", free: "Included", pro: "Included" },
      { feature: "Bulk rules & filters", free: "Basic", pro: "Advanced" },
      { feature: "Profiles & schedules", free: "Limited", pro: "Full" },
      { feature: "Traffic log", free: "Summary", pro: "Full history" },
      { feature: "Security assessment", free: "Core checks", pro: "Advanced reports" },
      { feature: "Ads", free: "Few, never intrusive", pro: "None" },
    ],
    adsNote:
      "Ads never appear when you block an app, toggle the firewall or read a security alert. Your app list and traffic are never shared with advertisers.",
  },
  waitlist: {
    eyebrow: "Early access",
    title: "Be the first to try Fortryn",
    subtitle: "Leave your email and we'll tell you when the beta opens. One email at launch — no spam.",
    label: "Email address",
    placeholder: "you@example.com",
    button: "Join",
    sending: "Joining…",
    success: "You're on the list. We'll email you when Fortryn is ready.",
    invalid: "Please enter a valid email address.",
    error: "Something went wrong. Please try again in a moment.",
    note: "We only use your email to tell you about Fortryn. You can ask us to delete it at any time. See our privacy policy.",
  },
  faq: {
    eyebrow: "FAQ",
    title: "Questions, answered plainly",
    items: [
      {
        q: "Why does Fortryn use a VPN?",
        a: "Android's VPN service is the only way to filter app traffic without root. Fortryn's VPN is local: traffic is filtered on your phone and is not sent to any Fortryn server.",
      },
      {
        q: "Can I use Fortryn with my other VPN?",
        a: "No. Android allows only one active VPN at a time. Fortryn checks for this before starting and tells you clearly instead of silently replacing your VPN.",
      },
      {
        q: "Will it drain my battery?",
        a: "Basic blocking is light. Detailed logging costs more, so it's optional and you control how long logs are kept.",
      },
      {
        q: "Why did the firewall stop on my phone?",
        a: "Some manufacturers restrict background services. Fortryn detects when protection stops, explains the likely cause and shows the steps for your device.",
      },
      {
        q: "Does Fortryn need an account?",
        a: "No. The core features work without an account, and your data stays on your device.",
      },
    ],
  },
  footer: {
    privacy: "Privacy policy",
    tagline: "Your apps. Your network. Your control.",
    principles: "Local-first · No account required · No traffic content inspection",
    rights: "© 2026 Fortryn. All rights reserved.",
  },
};

export type Dictionary = typeof en;
export default en;
