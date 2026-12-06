export type PrivacySection = {
  id: string;
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type PrivacyPolicy = {
  metaTitle: string;
  metaDescription: string;
  title: string;
  updated: string;
  status: string;
  summaryTitle: string;
  summary: string[];
  tocTitle: string;
  sections: PrivacySection[];
};

export const CONTACT_EMAIL = "privacy@fortryn.com";

const en: PrivacyPolicy = {
  metaTitle: "Privacy policy — Fortryn",
  metaDescription:
    "How Fortryn handles your data: local-first, no account, no traffic content inspection, and no sharing of your app list with advertisers.",
  title: "Privacy policy",
  updated: "Last updated: December 6, 2026",
  status:
    "Fortryn has not launched yet. This policy describes how the app and this website are designed to handle data, and will be updated before the app is released.",
  summaryTitle: "The short version",
  summary: [
    "Your firewall rules, app list, traffic log and scan results stay on your phone.",
    "Fortryn's VPN is local. Your traffic is not routed through our servers.",
    "We don't decrypt HTTPS and we never read the content of your messages.",
    "No account is needed for the core features.",
    "We never sell your data, and we never share your app list or traffic with advertisers.",
  ],
  tocTitle: "Contents",
  sections: [
    {
      id: "scope",
      heading: "1. Who we are and what this covers",
      paragraphs: [
        "Fortryn (\"we\", \"us\") makes the Fortryn app for Android and runs the website fortryn.com. This policy covers both.",
        "If a section applies only to the app or only to the website, it says so.",
      ],
    },
    {
      id: "on-device",
      heading: "2. Data that stays on your device",
      paragraphs: [
        "To work, the app processes the following data. By default it is stored only on your phone and is never sent to us:",
      ],
      bullets: [
        "Firewall rules and profiles you create.",
        "The list of apps installed on your phone, used to show them to you and apply your rules.",
        "Traffic log entries, if you turn the log on: time, app, the rule's decision, and the destination address or domain when Android makes it available.",
        "Security assessment results: permissions, special access, device admin apps, install source and matches against known stalkerware lists.",
        "Your settings, such as language and log retention period.",
      ],
    },
    {
      id: "vpn",
      heading: "3. How the local VPN works",
      paragraphs: [
        "Android only lets apps filter network traffic without root through its VPN service. Fortryn uses this service locally: traffic is checked against your rules on your phone, then either allowed to continue normally or blocked.",
        "Fortryn does not send your traffic to a remote VPN server, does not decrypt HTTPS, and does not read or store the content of what you browse, send or receive.",
        "Android shows a persistent notification while the VPN is active, and you can stop it at any time from the app or from Android settings.",
      ],
    },
    {
      id: "app-list",
      heading: "4. Your list of installed apps",
      paragraphs: [
        "Showing and controlling every app is Fortryn's core function, so the app requests permission to see all installed apps (QUERY_ALL_PACKAGES).",
        "We use this list only to provide the firewall and security assessment on your device. We do not sell it, and we do not share it with advertising, analytics or any other third party.",
      ],
    },
    {
      id: "your-apps",
      heading: "5. Fortryn and the apps you use",
      paragraphs: [
        "Fortryn is independent and has no connection to the apps whose names or logos appear on our website. We mention them only as examples, because they are the apps most people use.",
        "Fortryn changes nothing inside your apps, does not read their messages or notifications, and never touches your accounts in them. All it does is cut the internet connection of the app you choose, at the times you set, through the VPN permission that Android provides. When you switch the app back on, it works exactly as before.",
        "So you don't need to delete an app or sign out of your account. You keep it whole, and you decide when it goes online.",
      ],
    },
    {
      id: "third-parties",
      heading: "6. Services provided by others",
      paragraphs: ["Some features rely on third-party services that process limited data under their own privacy policies:"],
      bullets: [
        "Google Play: downloads, updates and Pro purchases go through Google Play. Google processes your payment details; we only receive confirmation of your purchase status.",
        "No advertising: Fortryn contains no advertising SDK. If that ever changes, we will update this policy first, and your app list and traffic will still never be shared with advertisers.",
        "Google Play Integrity (if enabled in a future version): may be used to check that the app and device have not been tampered with. Signals are produced by Google and checked by our server; they do not include your app list or traffic.",
      ],
    },
    {
      id: "never",
      heading: "7. What we never do",
      bullets: [
        "Sell your personal data.",
        "Pass your app list, traffic log or scan results to advertisers or analytics providers.",
        "Inspect the content of your traffic.",
        "Delete apps or revoke permissions automatically.",
        "Require an account for core features.",
      ],
    },
    {
      id: "website",
      heading: "8. This website",
      paragraphs: [
        "fortryn.com is hosted on Vercel. Like most web hosts, Vercel processes technical data such as your IP address, browser type and the pages requested, to deliver the site and protect it against abuse.",
        "The website currently uses no advertising, no analytics and no tracking cookies. Your language is detected from your browser's language setting and is not stored.",
        "If you join the waitlist, we store your email address, the site language you used and the date you signed up. This is kept in a database hosted by Supabase in the European Union (Frankfurt). We use it only to tell you about Fortryn's beta and launch, never share or sell it, and delete it when you ask us to.",
      ],
    },
    {
      id: "retention",
      heading: "9. Retention and deletion",
      bullets: [
        "You choose how long the traffic log is kept, and you can clear it at any time.",
        "Uninstalling Fortryn deletes all of its data from your phone.",
        "Rule exports are files you create and control. They contain your rules, not your traffic log.",
      ],
    },
    {
      id: "rights",
      heading: "10. Your rights",
      paragraphs: [
        "Depending on where you live (for example under the GDPR in Europe, the CCPA in California, or data protection laws in Saudi Arabia and the UAE), you may have the right to access, correct, delete or object to the processing of your personal data.",
        "Because the app keeps your data on your device, you can view and delete most of it directly in the app. For anything else, contact us and we will respond within the time required by law.",
      ],
    },
    {
      id: "children",
      heading: "11. Children",
      paragraphs: [
        "Fortryn is not directed at children under 13, and we do not knowingly collect personal data from them.",
      ],
    },
    {
      id: "security",
      heading: "12. Security",
      paragraphs: [
        "Keeping data on your device by default is our main safeguard. Where data does leave your device, it is sent over encrypted connections. No system is perfectly secure, but we design Fortryn to collect as little as possible.",
      ],
    },
    {
      id: "changes",
      heading: "13. Changes to this policy",
      paragraphs: [
        "We will update this page when our practices change, and change the date at the top. Significant changes will also be announced in the app.",
      ],
    },
    {
      id: "contact",
      heading: "14. Contact",
      paragraphs: [`For any privacy question or request, email ${CONTACT_EMAIL}.`],
    },
  ],
};

export default en;
