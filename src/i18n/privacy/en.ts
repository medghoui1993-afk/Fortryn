import { CONTACT_EMAIL, type LegalDoc } from "../legal";

export { CONTACT_EMAIL };
export type PrivacyPolicy = LegalDoc;

const en: LegalDoc = {
  metaTitle: "Privacy policy — Fortryn",
  metaDescription:
    "Fortryn keeps your choices on your phone. Its VPN runs only on your device, with no server, no account, no ads and no analytics.",
  title: "Privacy policy",
  updated: "Last updated: December 15, 2026",
  summaryTitle: "The short version",
  summary: [
    "The apps you take offline, their hours and your settings stay on your phone. We never receive them.",
    "Fortryn's VPN runs only on your phone. Your connections never pass through a server of ours.",
    "Fortryn does not read your messages, your notifications or the content of your connections.",
    "No account, no ads and no analytics in the app.",
    "You buy Pro through the app store. We never see your card or bank details.",
  ],
  tocTitle: "Contents",
  sections: [
    {
      id: "scope",
      heading: "1. Who we are",
      paragraphs: [
        "Fortryn (\"we\") makes the Fortryn app for Android and runs the website fortryn.com. This policy covers both.",
      ],
    },
    {
      id: "on-device",
      heading: "2. What stays on your phone",
      paragraphs: ["To work, the app keeps the following on your phone:"],
      bullets: [
        "The apps you take offline, on Wi-Fi, on mobile data or both.",
        "The offline hours you set for each app.",
        "Your settings, such as whether Fortryn alerts you when it stops.",
        "Whether you own Pro.",
      ],
    },
    {
      id: "on-device-storage",
      heading: "3. How that data is kept",
      paragraphs: [
        "This data is stored in the app's private space on your phone. It is never sent to us and is excluded from Android backups, so it does not reach any cloud account.",
        "Uninstalling Fortryn deletes all of it.",
      ],
    },
    {
      id: "vpn",
      heading: "4. How the local VPN works",
      paragraphs: [
        "Without root, Android lets an app cut the internet of another app only through VPN permission. That is why Fortryn asks for it.",
        "Only the apps you take offline are sent into Fortryn's VPN, and their connections stop on your phone. Every other app uses your network as usual.",
        "The VPN never connects to a remote server. Fortryn does not decrypt, read or record your connections or the sites your apps try to reach.",
        "Android shows a key icon while the VPN is on. You can turn it off at any time from the app or from Android settings.",
      ],
    },
    {
      id: "app-list",
      heading: "5. Why Fortryn sees your installed apps",
      paragraphs: [
        "Fortryn asks Android for the list of installed apps (QUERY_ALL_PACKAGES) so it can show them to you and apply your choices. The list is used on your phone only. We never receive it, sell it or share it.",
      ],
    },
    {
      id: "notifications",
      heading: "6. Notifications",
      paragraphs: [
        "If you allow it, Fortryn sends you one kind of notification: an alert when it stops, so you can turn it back on.",
        "The notification button on each app's page opens Android settings. Fortryn never reads the notifications of your apps.",
      ],
    },
    {
      id: "purchases",
      heading: "7. Buying Pro",
      paragraphs: [
        "Pro is bought through the store you installed Fortryn from, such as Huawei AppGallery. The store handles the payment under its own privacy policy.",
        "The app receives only a confirmation that your store account owns Pro. We never receive your card, bank or billing details.",
      ],
    },
    {
      id: "website",
      heading: "8. This website",
      paragraphs: [
        "fortryn.com is hosted by Vercel. Like most hosts, Vercel processes technical data such as your IP address and browser type to deliver the site and protect it from abuse.",
        "The site has no ads and no cookies. To see which pages people read, we use Vercel Web Analytics, which counts visits without cookies and without storing your IP address or anything that identifies you.",
        "If you join the waitlist, we keep your email address, the site language and the date you signed up, in a Supabase database in the European Union (Frankfurt). We use it only to tell you about Fortryn, and we delete it when you ask.",
      ],
    },
    {
      id: "rights",
      heading: "9. Your rights",
      paragraphs: [
        "Depending on where you live, you may have the right to see, correct or delete your personal data. The app's data is already in your hands: uninstall Fortryn to delete it. For your waitlist email or any other request, write to us and we will answer within the time the law sets.",
      ],
    },
    {
      id: "children",
      heading: "10. Children",
      paragraphs: ["Fortryn is not made for children under 13, and we do not knowingly collect their data."],
    },
    {
      id: "changes",
      heading: "11. Changes and contact",
      paragraphs: [
        "When our practices change, we update this page and the date at the top. Important changes are also announced in the app.",
        `For any privacy question or request, write to ${CONTACT_EMAIL}.`,
      ],
    },
  ],
};

export default en;
