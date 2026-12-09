# Fortryn product decisions

Decisions that shape the Android app and this site. Newest first. Each one records what was decided, why, and what it rules out.

## 2026-12-05 — MVP scope and principles

Context: review of the founding PRD (v0.1, 5 Dec 2026).

### D1. Smaller MVP: firewall only

**Decision:** The first release contains only:

- per-app internet blocking
- separate Wi-Fi and mobile data rules
- bulk selection and blocking
- clear diagnostics (status, VPN conflict, revoked permission, OEM background kills)

**Deferred:** traffic log, domain/IP filtering, profiles, schedules, security assessment.

**Why:** these features together are months of work for a small team. Shipping a reliable firewall first tests the core promise.

### D2. Simple engine first: blocked apps only

**Decision:** Only blocked apps are routed into the local VPN (`VpnService.Builder.addAllowedApplication`), and their packets are dropped. All other apps bypass the VPN entirely. There is no user-space forwarding of allowed traffic.

**Why:**

- low battery cost
- an engine fault cannot cut the whole phone's connectivity
- far less code than a user-space TCP/IP stack

**Trade-off:** no traffic log or domain filtering for allowed apps. Those need full forwarding, which is planned as a separate later phase.

**Wi-Fi vs mobile:** the VPN is rebuilt with a different blocked set when the active network type changes. Phase 0 must prove this is reliable.

### D3. No ads in the first version

**Decision:** No advertising SDK (AdMob or other) in v1. Test willingness to pay for Pro first, using the waitlist and pricing experiments.

**Why:** the competition (NetGuard, Rethink) is free. An ad SDK inside a privacy firewall weakens the trust-first positioning.

**Consequence:** the site and privacy policy state that Fortryn has no ads.

### D4. Trust: not an antivirus

**Decision:** Fortryn is never called an antivirus. It never claims to detect all spyware or to make a phone "100% safe". Security findings are indicators with stated limits, not verdicts.

### D5. The MVP adds schedules (decided 2026-12-05, updates D1)

**Decision:** Fortryn offers two things: peace of mind, by quieting noisy apps at chosen times, and protection, through the firewall. The MVP therefore adds simple time-based schedules on top of the firewall.

**Pro feature:** a timer next to each app's switch. For example, WhatsApp is allowed from 09:00 to 12:00, every day, until the user changes it. The user can still open the app manually at any time. Free users see the timer; tapping it shows the Pro upgrade screen.

**Engine note:** a schedule only changes the blocked set at set times. It reuses the Phase 0 rebuild, so no new routing engine is needed.

### D6. Landing page tone (decided 2026-12-05)

**Decision:** the landing page sells benefits. Limits such as "no app guarantees 100% security", what the checkup cannot detect, and the VPN technicalities live in the privacy policy and the checkup scope page, not on the landing page. D4 still applies: the page never claims 100% protection or that Fortryn detects all spyware.

**Monetisation:** paid Pro, no ads (D3). Never market "removes ads in other apps": Google Play policy forbids interfering with other apps' ads.

### D7. Logo

**Decision:** the logo is the "F made of two switches" mark: the top switch is on (green, allowed) and the middle one is off (red, blocked). The switch becomes the brand device across the site and the app.

**Colours (chosen 2026-12-05):**

- Tile: Grape `#7A2FF0`. Blue was rejected because it reads as Facebook; black leaves too little room for the palette.
- Knobs: on `#3DDC84`, off `#FF4D6D`.
- When the logo animates, each knob's colour follows its state: a knob moving to off turns red, a knob moving to on turns green.

**Style (chosen 2026-12-05):** "soft tactile" (option B) for the app icon, the Play icon and large sizes on the site. It uses a light gradient on the tile, a soft shadow under the F inside the tile, and a small highlight on the knobs so they look like real buttons. There is no outer shadow, because Google Play adds its own. There is also no light edge line around the tile: Play and Android crop the icon into their own shapes, which cut such a line and make it look broken. The flat version is used below 48px.

**Variants:**

- The bare F (no tile) is the secondary mark.
- A one-colour version, with the knobs cut out as holes, is used for Android 13+ themed icons.

Assets and colour tokens are in `D:\FORTRYN\fortryn-brand`.

### D10. Typography (decided 2026-12-06)

**Decision:**
- Latin: Readex Pro.
- Arabic: Alexandria, a geometric face that is strong in headlines.

Both are under the OFL licence. On the real site, self-host them, subset to the scripts used.

**Rejected:**
- The Arabic of Readex Pro.
- Eight other Arabic faces in a side-by-side test: Rubik, Almarai, Tajawal, Vazirmatn, Baloo Bhaijaan 2, Zain, IBM Plex Sans Arabic and Noto Kufi Arabic.

### D8. The checkup ships in v1 as beta (decided 2026-12-06, updates D1)

**Decision:** the "Is anyone watching you through your phone?" checkup (AR «هل يراقبك أحد من هاتفك؟») (sensitive permissions, accessibility services, device admins) is part of the first release, clearly labelled beta / coming soon. D4 still applies: it shows indicators with stated limits, never verdicts.

**Update (2026-12-06):** the checkup is a **Pro** feature. It is the hardest part of the product to build.

The rest of the Free/Pro split is not final. The site keeps the current list as a draft. The founder will decide each feature after it is built, because he sees most of the features as unique, and the market's leading apps give for free only per-app blocking with Wi-Fi and mobile-data rules.

### D9. Notification shortcut per app, Pro (decided 2026-12-06)

**Decision:**

- **Free:** each app row has a bell button that takes the user straight to that app's notification settings, plus a mark when the app is able to send notifications.
- **Pro:**
  - A "Clean your notifications" wizard. It orders the apps that are able to notify (long unused first, then games, shopping and news, with social apps last) and walks through them as cards: silence, keep or later. After each change in Settings, Fortryn checks the result and moves to the next card.
  - A monthly review, plus a prompt when a newly installed app is able to notify.
- **Permission:** the wizard asks for usage access (when each app was last opened, no content) only when it is opened, with a plain explanation.

**Fortryn never reads notifications.** No notification access permission is used. The button opens Android's own page for that app (`Settings.ACTION_APP_NOTIFICATION_SETTINGS` with `EXTRA_APP_PACKAGE`), and the user flips the switch there.

**Why it matters:** blocking an app's internet does not always stop its notifications. Push messages can arrive through Google Play services, which is a separate app.

**Limit:** Fortryn cannot change another app's notification state itself, and it cannot switch notifications on a schedule. On Android 13+ it can most likely read whether an app holds the `POST_NOTIFICATIONS` permission; verify this in Phase 0.

### Notes

- **GPLv3 (NetGuard):** do not copy or link NetGuard code without studying the licence obligations. Taking ideas from it, or building an independent implementation, does not by itself make Fortryn GPL.
- **Google Play and VpnService policy:** verify from Phase 0, not at the end. This covers the VpnService declaration, the `QUERY_ALL_PACKAGES` justification and target API 36. Check the current policy text directly.
- **Trademark:** search "Fortryn" in USPTO, EUIPO, WIPO and the target Gulf markets before investing further in the brand.
