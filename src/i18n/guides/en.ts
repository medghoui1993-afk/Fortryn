import type { GuideBundle } from "./types";

const en: GuideBundle = {
  chrome: {
    indexMetaTitle: "Fortryn guides: control which Android apps go online",
    indexMetaDescription:
      "Plain answers on cutting the internet for one app on Android, turning apps off at night, and what Fortryn can and can't do on your phone.",
    indexTitle: "Guides",
    indexLede: "Plain answers about keeping an app offline on Android, with or without Fortryn.",
    updated: "Updated",
    contents: "On this page",
    related: "Read next",
    ctaTitle: "Try your first quiet night.",
    ctaText: "Fortryn is in early access. Leave your email and we'll send you the link when it's ready.",
    ctaButton: "Get early access",
    safetyLink: "Is Fortryn safe?",
  },
  guides: [
    {
      slug: "block-internet-for-one-app-android",
      metaTitle: "How to cut the internet for one app on Android, without root",
      metaDescription:
        "Turn off Wi-Fi and mobile data for a single app on Samsung, Xiaomi, Pixel and other Android phones, and keep the rest of your phone online.",
      title: "How to cut the internet for one app on Android, without root",
      lede: "You want one app offline: WhatsApp at night, a video app that eats your data, a game that has no reason to go online. Turning off Wi-Fi or mobile data takes your calls, maps and everything else with it. Here is what your phone can already do, brand by brand, where it stops, and how Fortryn fills the gap.",
      updated: "2026-12-15",
      related: ["turn-off-apps-at-night-android", "is-fortryn-safe"],
      sections: [
        {
          id: "why-not-airplane-mode",
          heading: "Why not just turn off Wi-Fi or mobile data?",
          paragraphs: [
            "Because everything stops at once. WhatsApp calls, maps, email, bank codes and the apps you still need all go offline with the one you wanted to silence. And you have to remember to turn it all back on.",
            "What most people want is narrower: this one app offline, everything else working as usual.",
          ],
        },
        {
          id: "built-in-settings",
          heading: "What your phone can already do",
          paragraphs: [
            "Android has no single switch for this, but most phones offer part of it. Menu names change a little between versions, so look for the closest match.",
          ],
          bullets: [
            "Samsung (One UI): Settings › Connections › Data usage › Allowed network for apps. For each app you can choose Wi-Fi only or mobile data only. You can't turn off both, and there is no schedule.",
            "Xiaomi, Redmi and POCO (MIUI and HyperOS): open the app's info page, or the Security app's data usage screen, and find Restrict data usage. You can untick both Wi-Fi and mobile data for an app. It stays that way until you change it by hand.",
            "Google Pixel and most other phones: Settings › Apps › the app › Mobile data & Wi-Fi, then turn off Background data. The app stops using mobile data in the background, but it still works on Wi-Fi and whenever you open it.",
          ],
        },
        {
          id: "where-it-stops",
          heading: "Where the built-in settings stop",
          bullets: [
            "No hours. Nothing turns the app off at 23:00 and back on at 07:00. You do it by hand, every day.",
            "Not every phone can cut both Wi-Fi and mobile data for one app.",
            "Background data only covers mobile data, and only while the app is in the background.",
            "The settings sit in a different place for every app, so it's hard to see what you've blocked.",
          ],
        },
        {
          id: "with-fortryn",
          heading: "How Fortryn does it",
          paragraphs: [
            "Fortryn gives every app one switch. Turn it off and that app loses Wi-Fi and mobile data together. If you prefer, cut only one of them, for example to keep a video app on Wi-Fi only.",
            "Then pick the hours. Fortryn turns the switch off and on at the times you set, every day, and the rest of your phone stays online.",
            "It needs no root. Fortryn uses Android's VPN feature, but nothing leaves your phone: only the apps you block pass through it, and their traffic is dropped there. Fortryn itself doesn't even have Android's internet permission.",
          ],
        },
        {
          id: "steps",
          heading: "Step by step",
          steps: [
            "Install Fortryn and approve its local VPN once.",
            "Find the app you want offline and turn off its switch.",
            "Optional: tap the clock next to it and choose the hours. The free version includes one daily schedule for one app.",
          ],
          after: ["To bring the app back, turn its switch on. It works exactly as before: Fortryn changes nothing inside it."],
        },
        {
          id: "good-to-know",
          heading: "Good to know",
          bullets: [
            "Android runs one VPN at a time. If you already use another VPN, Fortryn tells you before it starts and never replaces yours without asking.",
            "Normal phone calls and SMS don't use an app's internet, so they still reach you.",
            "Fortryn decides only whether an app can go online. It never reads your messages or notifications.",
          ],
        },
      ],
    },
    {
      slug: "turn-off-apps-at-night-android",
      metaTitle: "How to turn off WhatsApp or TikTok at night on Android, automatically",
      metaDescription:
        "Do Not Disturb, Focus mode or cutting the app's internet: what each one really does at night, and how to set each up on Android.",
      title: "How to turn off WhatsApp, TikTok or any app at night on Android, automatically",
      lede: "Android gives you three ways to quiet an app at night, and they don't do the same thing. One hides the noise, one hides the app, and one takes the app offline. Here is what each does, so you can choose the one that fits.",
      updated: "2026-12-15",
      related: ["block-internet-for-one-app-android", "is-fortryn-safe"],
      sections: [
        {
          id: "three-ways",
          heading: "Three ways, three different results",
          bullets: [
            "Do Not Disturb and Bedtime mode silence notifications. The app still runs and messages still arrive; you just don't hear them. Good if all you want is silence.",
            "Focus mode, in Digital Wellbeing on Pixel, Samsung and many other phones, pauses the apps you choose on a schedule. You can't open them, and their notifications stay hidden until focus ends. Good if the problem is picking up the phone and opening the app.",
            "Cutting the app's internet takes it offline. It can't receive or send anything: WhatsApp messages wait on WhatsApp's servers and arrive when the app is back online, and the sender sees one grey tick meanwhile. Good if you want the app truly quiet, with no data and nothing arriving.",
          ],
          after: [
            "App timers in Digital Wellbeing are different again: they limit how long you use an app each day. They don't follow hours.",
          ],
        },
        {
          id: "focus-mode",
          heading: "Set it up with Focus mode",
          steps: [
            "Open Settings › Digital Wellbeing & parental controls › Focus mode.",
            "Choose the apps to pause, for example TikTok and Instagram.",
            "Tap Set a schedule, pick the days and hours, and save.",
          ],
        },
        {
          id: "fortryn",
          heading: "Set it up with Fortryn",
          steps: [
            "Open Fortryn and find WhatsApp, or any app.",
            "Tap the clock next to it.",
            "Choose From 23:00 To 07:00 and tap Save schedule.",
          ],
          after: [
            "Every night at 23:00 that app goes offline, and at 07:00 it comes back by itself. What was sent overnight arrives in the morning. The free version includes one daily schedule for one app; Fortryn Pro gives every app its own hours.",
          ],
        },
        {
          id: "which-one",
          heading: "Which one should you choose?",
          bullets: [
            "You only want silence while you sleep: Do Not Disturb or Bedtime mode.",
            "You keep opening TikTok or Instagram in bed: Focus mode.",
            "You want WhatsApp or a work chat truly offline until morning, or an app to stop using data at set hours: cut its internet with Fortryn.",
          ],
          after: ["They work together. Many people use Bedtime mode for the whole phone and Fortryn for the one or two apps that never stop."],
        },
        {
          id: "questions",
          heading: "Common questions",
          bullets: [
            "Will I miss phone calls? No. Normal calls and SMS don't go through an app's internet. WhatsApp calls won't ring while WhatsApp is offline.",
            "Does the other person know? They see one grey tick until the app is back online, as if your phone were off.",
            "What if I need the app at 2 a.m.? Turn its switch on in Fortryn. It's back online at once.",
          ],
        },
      ],
    },
    {
      slug: "is-fortryn-safe",
      metaTitle: "Is Fortryn safe? What it can and can't do on your phone",
      metaDescription:
        "Fortryn uses Android's VPN feature, but nothing leaves your phone and the app has no internet permission. Every permission explained, and how to check it yourself.",
      title: "Is Fortryn safe? What it can and can't do on your phone",
      lede: "Fortryn asks for VPN permission, and that word rightly makes people careful. Here is exactly what Fortryn does with it, what it can't do, and how to check all of it yourself.",
      updated: "2026-12-15",
      related: ["block-internet-for-one-app-android", "turn-off-apps-at-night-android"],
      sections: [
        {
          id: "short-answer",
          heading: "The short answer",
          bullets: [
            "Fortryn runs only on your phone. There is no Fortryn server and no account.",
            "Fortryn doesn't have Android's internet permission, so it can't send anything anywhere.",
            "Only the apps you block pass through Fortryn. It drops their traffic without looking inside it. Every other app skips Fortryn entirely.",
            "No ads and no analytics in the app.",
            "Fortryn can't read your messages, notifications, contacts or screen.",
          ],
        },
        {
          id: "why-vpn",
          heading: "Why does it need a VPN?",
          paragraphs: [
            "On a phone without root, Android lets an app control another app's internet in one way: a VPN service. Fortryn creates one on your phone, and it connects to no server.",
            "So it isn't the kind of VPN that hides your location. Your address and your connection stay the same, and websites see you as usual. The VPN is only the gate where Fortryn stops the apps you chose.",
          ],
        },
        {
          id: "permissions",
          heading: "Every permission, and why",
          bullets: [
            "VPN, which you approve once: to stop the apps you block from going online.",
            "See installed apps: to show you the list of apps to choose from. The list never leaves your phone.",
            "Run at startup: to put your rules back after the phone restarts.",
            "Notifications: Android requires a visible notice while a VPN runs, and Fortryn uses it to show its status.",
            "Network state: to know whether you're on Wi-Fi or mobile data, so a Wi-Fi-only rule works.",
          ],
          after: [
            "Fortryn doesn't ask for internet access, contacts, location, microphone, camera, SMS, accessibility or device admin.",
          ],
        },
        {
          id: "check",
          heading: "Check it yourself",
          steps: [
            "Open Settings › Apps › Fortryn › Permissions. Android lists everything Fortryn can access.",
            "While Fortryn is on, a key icon appears in the status bar, and Settings shows Fortryn as your active VPN.",
            "Turn Fortryn off from the app or from Quick Settings. Every app goes back online at once.",
          ],
        },
        {
          id: "limits",
          heading: "What Fortryn can't do",
          bullets: [
            "It can't block normal phone calls or SMS, because they don't use the internet.",
            "It can't run alongside another VPN. Android allows one at a time.",
            "It isn't an antivirus and doesn't remove harmful apps. It only decides which apps can go online, and when.",
          ],
        },
        {
          id: "who",
          heading: "Who makes Fortryn",
          paragraphs: [
            "Fortryn is an independent app. The privacy policy explains in detail what is stored and where, and you can write to privacy@fortryn.com with any question.",
          ],
        },
      ],
    },
  ],
};

export default en;
