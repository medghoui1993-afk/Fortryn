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

### Notes

- **GPLv3 (NetGuard):** do not copy or link NetGuard code without studying the licence obligations. Taking ideas from it, or building an independent implementation, does not by itself make Fortryn GPL.
- **Google Play and VpnService policy:** verify from Phase 0, not at the end. This covers the VpnService declaration, the `QUERY_ALL_PACKAGES` justification and target API 36. Check the current policy text directly.
- **Trademark:** search "Fortryn" in USPTO, EUIPO, WIPO and the target Gulf markets before investing further in the brand.
