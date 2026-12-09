import { CONTACT_EMAIL, type LegalDoc } from "../legal";

const en: LegalDoc = {
  metaTitle: "Terms of use — Fortryn",
  metaDescription:
    "The terms for using Fortryn: what the free version and Pro include, how purchases and refunds work, and what you decide.",
  title: "Terms of use",
  updated: "Last updated: December 9, 2026",
  summaryTitle: "The short version",
  summary: [
    "Fortryn cuts the internet of the apps you choose, on your phone, at the hours you set.",
    "The free version lets you take any app offline and set hours for one app.",
    "Pro is paid once through the app store. There is no subscription.",
    "You decide which apps go offline. Keep online the apps you need for calls, banking or emergencies.",
  ],
  tocTitle: "Contents",
  sections: [
    {
      id: "agreement",
      heading: "1. These terms",
      paragraphs: [
        "These terms apply when you use the Fortryn app for Android or the website fortryn.com. By using them, you accept these terms. If you don't accept them, please don't use Fortryn.",
      ],
    },
    {
      id: "service",
      heading: "2. What Fortryn does",
      paragraphs: [
        "Fortryn cuts the internet of the apps you choose, on Wi-Fi, mobile data or both, all the time or at set hours. It works on your phone through Android's VPN permission, without root and without a server.",
        "Fortryn does not remove viruses or protect your phone from attacks. It controls when your apps can go online.",
      ],
    },
    {
      id: "plans",
      heading: "3. Free version and Pro",
      bullets: [
        "The free version lets you take any number of apps offline and set offline hours for one app.",
        "Pro lets every app have its own hours. It is a one-time purchase, with no subscription.",
        "Pro is linked to the store account you bought it with. Reinstall Fortryn with the same account to get it back.",
        "A purchase in one store does not carry over to another store.",
        "The price is shown in the app before you pay and may differ by country.",
      ],
    },
    {
      id: "refunds",
      heading: "4. Payments and refunds",
      paragraphs: [
        "The store you buy from handles the payment and refunds under its own rules. If something went wrong with your purchase, write to us and we will help.",
      ],
    },
    {
      id: "your-choices",
      heading: "5. What you decide",
      paragraphs: [
        "An app you take offline cannot send or receive messages, calls over the internet, updates or alerts until it goes back online. Keep online the apps you rely on for emergencies, work or banking.",
        "Android stops Fortryn if another VPN app starts, and some phones may stop apps to save battery. When Fortryn stops, your apps go back online. Fortryn alerts you when it can, but we cannot promise it never stops.",
      ],
    },
    {
      id: "use",
      heading: "6. Fair use",
      bullets: [
        "Use Fortryn on your own phone, or on a phone whose owner agrees.",
        "Don't copy, resell or redistribute the app.",
        "Don't use Fortryn to break the law or the rules of a network you use.",
      ],
    },
    {
      id: "changes-to-app",
      heading: "7. Updates",
      paragraphs: [
        "We improve Fortryn over time, so features may change. If you bought Pro, you keep the features it included when you bought it.",
      ],
    },
    {
      id: "liability",
      heading: "8. Limits of our responsibility",
      paragraphs: [
        "Fortryn is provided as it is. To the extent the law allows, we are not responsible for indirect losses, such as a message you missed while an app was offline.",
        "Nothing in these terms removes the rights consumer law gives you where you live.",
      ],
    },
    {
      id: "trademarks",
      heading: "9. Other apps and their names",
      paragraphs: [
        "Fortryn is independent. The names and logos of the apps shown on our website belong to their owners, who do not sponsor or endorse Fortryn.",
      ],
    },
    {
      id: "contact",
      heading: "10. Changes and contact",
      paragraphs: [
        "When these terms change, we update this page and the date at the top. Important changes are also announced in the app.",
        `For any question, write to ${CONTACT_EMAIL}.`,
      ],
    },
  ],
};

export default en;
