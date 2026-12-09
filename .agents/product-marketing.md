# Product Marketing Context

**Document version:** v4
**Last updated:** 2026-12-07

Pre-launch product. Nothing here comes from paying customers yet: customer language is taken from public forum threads and from the founder's own words, and is marked as such. Replace it with interview and review data as it arrives.

## Product Overview

**One-liner:** One switch per app: decide which apps reach the internet, and when.

**What it does:** Fortryn lets an Android user cut the internet for any single app, on Wi-Fi, on mobile data, or both, without root. Schedules turn those switches on and off at set times, so WhatsApp can go quiet at night or YouTube can stay off mobile data. Everything runs on the phone: no account, no ads, nothing sent to a Fortryn server.

**Product category:** "No-root firewall for Android" is how technical users search. Most target users search by the job instead:
- "block internet for one app"
- "turn off WhatsApp without turning off the internet"
- "airplane mode for one app"

The brand should sit on the job ("app control", "quiet hours for apps") and keep "firewall" as the proof word.

**Product type:** Consumer Android app (B2C), Google Play.

**Business model:** Freemium with paid Pro, no ads (decision D3).
- **Free:** per-app switches, Wi-Fi and mobile rules, a notifications button for every app (opens Android's notification settings), and ONE schedule for ONE app (for example, WhatsApp offline 21:00–07:00 every day).
- **Pro:** hours for every app. A free user who already has their schedule and taps the clock of a second app sees the Pro screen, which leads with the quiet hours their own schedule already gives them (D5).
- **Price:** $14.99, paid once, with local prices from Google Play (decided 2026-12-07). No subscription.

## Target Audience

**Target users:** Android owners worldwide. The app is on Google Play in every country. Key regions:
- the US and Europe
- Morocco, the Gulf and the wider MENA region

The site already has four languages: English, Arabic, French and Spanish. Users are not technical: they know apps and Wi-Fi, but not VPNs or firewalls.

**Global by default (founder, 2026-12-06):** never design copy or imagery for one region. Arabic gets full RTL as a first-class language, but it is one language among four, not the product's centre.

**Decision-maker:** the phone owner. A parent decides for a child's phone.

**Primary use case:** stop a specific app from using the internet for a while, without turning off Wi-Fi or data for the whole phone.

**Jobs to be done:**
- "Give me quiet from an app at times I choose, without missing everything else." (WhatsApp at night, Slack/Teams after work.)
- "Stop apps from using my data or talking to the internet when I don't want them to." (Data saving, roaming, suspicious apps.)
- "Let me feel in control of what my phone does behind my back." (Privacy, peace of mind.)

**Use cases (agreed with the founder, 2026-12-05):**
- **Sleep:** WhatsApp quiet from 23:00 to 07:00.
- **Work focus:** social apps off during work hours.
- **After work:** Slack/Teams off in the evening.
- **Data saving:** YouTube/Netflix on Wi-Fi only.
- **Roaming:** cut everything except maps and messages abroad.
- **Privacy:** a flashlight or game app that has no reason to go online.
- **Kids:** games work offline only.

## Personas

B2C, so these are user types, not buying roles.

| Persona | Cares about | Challenge | Value we promise |
|---|---|---|---|
| **The always-reachable** (worker, student, parent) | Evenings and nights without pings; not looking rude | WhatsApp and work chats never stop. Turning off data cuts calls and maps too. Do Not Disturb still lets messages arrive. | Quiet hours per app, set once, on schedule |
| **The privacy-minded** | Knowing which apps go online and why | Apps connect in the background; Android offers no simple per-app off switch | One switch per app, and nothing leaves the phone |
| **The data-counter** (limited plan, traveller) | Not wasting mobile data or paying roaming | Video and auto-updating apps eat the plan | Wi-Fi-only rules per app, roaming mode |
| **The parent** | Child's games and apps not going online | Parental tools feel heavy or need accounts | Offline-only games with a simple switch (on the child's phone) |

## Problems & Pain Points

**Core problem:** Android has no simple per-app internet switch. Users who want one app silent end up cutting the internet for the whole phone.

**Why alternatives fall short:**
- **Turning off Wi-Fi or data:** everything stops, including calls over the internet, maps and banking.
- **Do Not Disturb:** hides notifications only. The app still syncs and messages still arrive.
- **Digital Wellbeing timers and focus mode:** pause the app on screen. They don't control its network access (verify on current Android before saying so publicly).
- **Samsung "Allowed network for apps":** offers Wi-Fi only or mobile only, not both off. Samsung forum users say there is no way to block an app completely.
- **Existing firewalls (NetGuard, Rethink and similar):** powerful, but technical, English-first, and without simple time schedules as the main flow (verify each before any public comparison).

**What it costs them:**
- Sleep and evenings interrupted.
- Mobile data and roaming money.
- A feeling that the phone does things behind their back.

**Emotional tension:**
- Always on call.
- Guilt about not answering.
- Unease about hidden app activity.
- Fear of a monitored phone. Handle this carefully and positively; never use scare tactics (D4).

## Competitive Landscape

**Direct (per-app firewalls, no root, VPN slot):**
- NetGuard: open source, trusted, but a technical interface. It cannot run alongside another VPN (true for us as well).
- Rethink DNS + Firewall: powerful but complex.
- DataGuard, Net Blocker, Cakebyte, InviZible: varied quality.

**Secondary (same job, different tool):**
- Digital Wellbeing / Focus mode: built in and free, but limits use rather than network.
- Do Not Disturb.
- Samsung per-app network setting.
- Manufacturer data savers.

**App blockers and screen-time apps (AppBlock, BlockSite, Stay Focused):**
- They schedule well, but they lock the app's screen; the app keeps receiving in the background.
- Users with the "WhatsApp at night" problem end up combining two apps: a firewall to cut the network and a blocker to schedule it.

**Indirect:**
- Airplane mode or turning off data.
- Uninstalling the app.
- Force-stopping it. Users report this only works for a while.
- Shizuku-based firewalls (ShizuWall): no VPN slot, but setup is too technical for our users.

**Where they fall short for our users:**
- Built-in options don't actually stop the network for a single app.
- Firewalls stop it, but speak to engineers, not to someone who just wants quiet at night.
- None leads with schedules or with Arabic.

## Differentiation

**Key differentiators:**
- **Schedules first:** time-based per-app switching is the product's core, not a hidden setting. The Pro timer goes per app.
- **Plain language in four languages (EN, AR, FR, ES),** with full RTL for Arabic, which few competitors offer. Built for people who will never read the word "iptables".
- **One visual idea:** the switch. The logo, the app and the site all use the same on/off device.
- **Trust by design:** local only, no account, no ads, honest status and diagnostics (what stopped protection, and how to fix it on this phone brand).

**How we do it differently:** the user picks an app and a time. Fortryn handles the VPN slot, the network changes, and manufacturer battery killers.

**Why that's better:** the result users want (a quiet app) in two taps, instead of a technical tool they have to learn.

**Why customers choose us (hypothesis, to validate):** the "per-app airplane mode on a schedule" that forum users ask for, in their language, and a product that looks trustworthy.

## Objections

| Objection | Response |
|---|---|
| "It's a VPN. Does it send my data somewhere?" | No. The VPN is how Android lets an app filter traffic without root. It stays on your phone; nothing goes to a Fortryn server. (Details on the privacy page, not the hero.) |
| "Will it drain my battery?" | Only apps you block pass through Fortryn; everything else bypasses it (engine decision D2). Back with measured numbers before claiming more. |
| "I already use a VPN." | Android allows one VPN at a time. Fortryn detects this and tells you, and never silently replaces your VPN. Honest FAQ answer; anti-persona for now. |
| "Why pay when NetGuard is free?" | Free covers the core switches. Pro is for people who want set-and-forget timers per app. We never sell your data and never show ads. |
| "Will I miss important messages?" | You choose the hours and the apps. You can turn an app back on in one tap at any time. |

**Anti-persona:**
- People who must keep another VPN running all day.
- Rooted power users who want iptables-level control.
- People who want an antivirus or malware removal (D4).
- People who want to block ads inside other apps. Never market this (Play policy).

## Switching Dynamics

- **Push:** constant pings; data running out; "I turned off the internet and missed a call"; Do Not Disturb doesn't really stop WhatsApp.
- **Pull:** one switch per app; set the hours once; quiet nights; nothing leaves the phone; looks friendly, not technical.
- **Habit:** turning data off and on by hand; airplane mode at night; just living with the noise.
- **Anxiety:**
  - "A VPN? Is it spying on me?"
  - "Will I miss something urgent?"
  - "Will it break my apps?"
  - "Will the phone kill it in the background?"

## Customer Language

**How they describe the problem** (verbatim, public forums; not our customers yet):
- "Turn off WhatsApp without turning off the internet"
- "Stop internet for one application only"
- "How to set only one app to airplane mode"
- "Block internet access of WhatsApp — Please help"
- "Force stopping WhatsApp works for some time only and it again starts working"
- Samsung users: there is "no way to block it completely"

**More public language (research 2026-12-06):**
- A Medium guide to per-app blocking: "extremely useful, especially when you want to avoid office WhatsApp messages"
- Samsung Community: a user asks to block notifications from a specific app on a schedule, like Do Not Disturb
- Apple and Mac forums: WhatsApp gets through Focus and Sleep modes, and it is "all or nothing"
- Rethink GitHub #27, "Scheduled-based Firewall": open since 2020-08. Also #341 (time-based rules) and #406
- Arabic tutorial sites rank for «إيقاف الانترنت عن التطبيقات» (Net Blocker, NetGuard guides). The demand exists in Arabic, but the answers are generic how-tos.

**Problem clusters, ranked by evidence (2026-12-06):**
1. **No off switch for one app:** the whole phone goes offline to quiet one app. Many Samsung, Android Central and Arabic threads.
2. **Always-on work chats:**
   - "Always On" survey: 76% say work notifications interrupt rest.
   - South African survey: 81% get work messages after hours, 35% after 10pm. Self-selected sample.
   - UK survey: 58% feel obliged to answer outside work hours.
   - Eurofound: stress is 59% among people contacted daily, against 17% among those never contacted.
3. **Built-in tools leak:**
   - Do Not Disturb and Focus let WhatsApp through.
   - Digital Wellbeing pauses the app's screen only.
   - Samsung allows Wi-Fi-only or mobile-only, never both off.
   - Force-stopping WhatsApp "works for some time only".
4. **Schedules are missing from firewalls,** and blockers don't cut the network. A request open for 5+ years at Rethink.
5. **Firewall friction** (product and FAQ topics, not the hero):
   - The one-VPN limit.
   - Battery doubts.
   - Phone makers killing the app in the background (Rethink #9: Oppo "mercilessly reaps app").
   - Push notifications breaking (Rethink #1115, 28 comments).
   - Some banking apps refuse to work while a VPN is on.
6. **Data and roaming:** a generic pain; built-in Data Saver covers part of it.
7. **"Is my phone monitored?":** high search interest. The checkup answers it (beta).
8. **Kids' games:** Family Link covers time and purchases. Cutting the network is still left to the parent.

**How the founder describes it** (Arabic, own words; brand-voice source):
- «نحمي الخصوصية ونتحكم في التطبيقات التي تتوقف وتبدأ في ساعات معينة» ("We protect privacy and control which apps stop and start at set hours.")
- «إغلاق رسائل واتساب»، «تصفح بأمان» ("Close WhatsApp messages", "Browse safely.")
- «راحة البال من إزعاج التطبيقات + الحماية» ("Peace of mind from app noise, plus protection.")

**Words to use:** switch, on/off, quiet, hours, your apps, your data, your phone, choose, stays on your phone. In Arabic: مفتاح، أوقف/شغّل، هدوء، ساعات، تطبيقاتك، باقتك، يبقى في هاتفك.

**Words to avoid:**
- In headlines: VPN, firewall rules, packets, traffic, iptables. Technical terms go in the FAQ or privacy page only.
- Anywhere: antivirus, 100% safe, unhackable, spy-proof, "removes ads", fear language ("you are being watched!").

**Glossary:**

| Term | Meaning |
|---|---|
| Switch (مفتاح) | Per-app on/off for internet; green = allowed, red = blocked |
| Schedule (جدول) | Free: simple times when a set of switches change |
| App timer (مؤقّت التطبيق) | Pro: allowed hours next to one app's switch, repeats daily |
| Quiet hours (ساعات الهدوء) | Marketing name for a schedule that blocks noisy apps |
| Checkup (الفحص) | "Is your phone monitored?" indicators; always with stated limits (D4) |

## Brand Voice

| Attribute | Means | Doesn't mean | Example line |
|---|---|---|---|
| Calm | Short sentences, a quiet confidence, peace of mind as the feeling | Sleepy or vague | «واتساب ينام معك.» ("WhatsApp sleeps when you do.") (draft) |
| In control | The user decides; verbs in the imperative and second person | Bossy, or technical jargon | "Your apps. Your hours." |
| Warm and plain | Everyday Darija-friendly MSA; English at a 7th-grade level | Slang, or cute jokes about security | «اختار التطبيق، واختار الوقت.» ("Pick the app, pick the time.") |
| Honest | Promises what is true; limits live on the scope pages (D6) | Disclaimers in the hero | "Stays on your phone." |

**Tone by context:**
- **Support:** direct steps first, brand of phone named, no blame.
- **Launch:** proud and simple, one benefit per line.
- **Errors:** what stopped, why, one button to fix.
- **Sales/paywall:** show the timer working before asking; never guilt.
- **Social:** everyday scenes (night, office, roaming), with the switch as the hero.

**Terms we own:** the switch; quiet hours; "one switch per app"; «مفتاح لكل تطبيق».

**Never use (and why):**
- "Antivirus" and "100% protection": untrue, D4.
- "Removes ads": Play policy.
- "VPN" as a benefit: people read it as hiding their IP, which Fortryn does not do.
- "Hack" and "spy" fear hooks: they erode trust.

## Proof Points

**Metrics:** none yet. Phase 0 emulator tests 1–5 pass; real-device tests are pending.

**Customers:** none yet (pre-launch).

**Testimonials:** none. Never invent them.

**Value themes:**

| Theme | Proof available now |
|---|---|
| Stays on your phone | Architecture: local VPN, no server; privacy policy |
| No ads, no account | Decision D3; the app has no ad SDK and no sign-up |
| Works without root | Android VpnService |
| Light on battery | Only blocked apps enter the VPN (D2); needs measurements before numbers |

**To verify before claiming** (Phase 0 on a real device): when WhatsApp is blocked, does the sender see one tick (not delivered) until the block ends? It is a strong benefit only if push wake-ups through Google Play services don't bypass it.

## Goals

**Business goal:** validate demand and willingness to pay before launch.

**Conversion action:** join the waitlist. Later: install from Play, and try the Pro timer.

**Current metrics:** waitlist count is in Supabase (`join_waitlist`). No traffic yet; the site is behind Vercel Deployment Protection.

## Learnings

*Decisions and tested lessons. Newest first. Keep it to about 20 active entries.*

| Date | Learning | Evidence | Applies to | Status |
|---|---|---|---|---|
| 2026-12-07 | The free plan is "one schedule for one app". Say it plainly on the site and in the app; never promise free "schedules" in the plural | Founder decision after the schedules engine was built | copywriting, pricing, paywalls | active |
| 2026-12-06 | Arabic copy is plain Modern Standard Arabic written for marketing, never dialect. Use «يتوقف / أوقف / بلا إنترنت» and never «يسكت / تسكت / إسكات». Write tanween on the letter before the alif (واحدًا). Never glue «و» or «لـ» to a Latin name such as Fortryn or Slack: restructure the sentence instead. Trust lines name the customer's benefit; never explain our business model ("we earn from Pro") | Founder feedback on landing v2 | copywriting (AR) | active |
| 2026-12-06 | Don't label Pro features as Pro outside the plans section (no PRO badge in the hero demo). Visitors discover Pro when they need it. Describe the Pro per-app hours as "WhatsApp goes online from 9 to 12 only, then switches off by itself" | Founder feedback on landing v2 | copywriting, design | active |
| 2026-12-06 | The audience is global (US, Europe, MENA), so imagery uses objects, phones and scenes rather than people, and copy never assumes one region | Founder correction | copywriting, image, aso | active |
| 2026-12-06 | Image style is soft tactile scenes in code, matching the logo and icons, with the moment's colours. Real app screens are used only in "three steps". No stock photos or flat people illustrations | Founder approval of the image-style page | image, design | active |
| 2026-12-06 | The founder rejected hero lines "Airplane mode for one app", "Your apps sleep when you do" and "One switch for every app". The hero needs a broader, aspirational line grounded in the research clusters | Founder feedback on v1 copy | copywriting | active |
| 2026-12-06 | The checkup ships in v1, labelled beta / coming soon | Founder decision (D8) | copywriting, product | active |
| 2026-12-06 | "Set up in under a minute" is approved for copy; confirm it with timed beta tests | Founder decision | copywriting | watch |
| 2026-12-06 | Any app may be named in examples, with a non-affiliation line; we never call apps bad or suspicious | Founder decision | copywriting, image | active |
| 2026-12-05 | The landing page sells benefits only; limits and technical detail go to the privacy and scope pages | Founder decision D6 | copywriting, cro | active |
| 2026-12-05 | Never call it an antivirus or promise 100% protection | Founder decision D4 | all | active |
| 2026-12-05 | No ad-removal marketing; no ads in the product | D3, D6, Play policy | all | active |
| 2026-12-05 | Real app names and official logos in demos build credibility; lookalike icons hurt it. Add a non-affiliation line; no third-party logos on the Play listing without permission | Founder feedback | copywriting, image, aso | active |
| 2026-12-05 | Brand device = the switch-F logo (Grape #7A2FF0, soft tactile); knob colour follows on/off state | D7 | image, copywriting, design | active |

## Changelog

*Newest first. One line per revision: what changed and why.*
- v4 (2026-12-07): Business model now matches the built app: Free = one schedule for one app plus the notifications button; Pro = hours for every app; price $14.99 paid once. The founder approved the free-plan wording.
- v3 (2026-12-06): Changed Target Audience from Arabic-first to global (US, Europe, MENA; four languages); Differentiation now names four languages; added the global-audience and image-style learnings. The founder corrected the market scope.
- v2 (2026-12-06): Added the research problem clusters, the app-blocker competitor category, new public language and founder decisions (checkup in v1 as beta, naming apps, setup in under a minute).
- v1 (2026-12-05): Initial context, drafted from the site copy, docs/decisions.md, founder messages and public forum language.
