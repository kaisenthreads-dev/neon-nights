# NEON NIGHTS — Store Listing Reference

Draft copy and submission answers for Google Play Console and App Store Connect. This file isn't shipped in the app — it's just reference material for filling out the actual store listings.

## App identity

- **App name**: NEON NIGHTS
- **Subtitle (iOS, 30 char)**: Japan Underground Tour Tickets
- **Short description (Android, 80 char)**: Find & buy tickets to underground metal, hardcore & J-rock shows in Japan
- **Primary category**: Entertainment (iOS: consider adding Travel as secondary)
- **Privacy policy URL**: https://github.com/kaisenthreads-dev/-neon-nights-data/blob/main/PRIVACY.md
- **Support contact**: neononiband@outlook.jp

## Full description (both stores)

NEON NIGHTS helps foreign fans find and buy tickets to underground metal, hardcore, visual kei, and J-rock shows across Japan — presented by NEON ONI.

Japanese livehouse ticketing is scattered across a dozen different platforms (Livepocket, e+, tiget, Ticket Pia, and more), mostly in Japanese, with confusing door-vs-advance pricing and cash-only quirks that catch visitors off guard. NEON NIGHTS pulls it together in one place.

**Features**
- Browse real, manually verified shows across Tokyo, Osaka, Nagoya, Kyoto, Fukuoka, Sapporo, and more
- See door vs. advance pricing clearly, with currency conversion to your home currency (GBP, USD, EUR, AUD)
- Search by venue or band, filter by city or door-ticket availability
- Save shows you're interested in
- Buy directly from the actual ticket platform the venue or band uses — no scraping, no middleman markup
- Top Tips section: a practical guide to Japanese livehouse culture — the 1-drink system, cheki, cash-only etiquette, and a romaji phrase table for talking to staff and bands

Whether you're planning a trip around a specific tour or just want to see what's happening in the underground scene while you're in Japan, NEON NIGHTS gets you from browsing to buying fast.

*Not affiliated with any venue, platform, or artist listed.*

## Keywords (iOS, 100 char max, comma-separated)

```
japan,metal,hardcore,visual kei,jrock,tickets,concert,livehouse,tokyo,osaka,tour,gig
```

## Content rating notes

- No violence, no user-generated content, no gambling
- **Mentions alcohol** (Top Tips explains livehouses' mandatory "1-drink" system) — this may bump the content rating up a tier (e.g. Teen instead of Everyone) on both stores' questionnaires. Answer the alcohol-reference question honestly.
- No account system, no chat/messaging between users

## Google Play — Data Safety form answers

| Question | Answer |
|---|---|
| Does the app collect or share user data? | Yes (via third-party SDK only) |
| Location | Not collected |
| Personal info (name, email, etc.) | Not collected |
| Financial info | Not collected — payment happens entirely on third-party ticket platforms outside the app |
| Photos/videos/audio/files/contacts/calendar | Not collected |
| Device or other IDs | Collected — **by Google AdMob** (advertising ID), for advertising purposes |
| Is data encrypted in transit? | Yes (HTTPS) |
| Can users request data deletion? | N/A — we don't store any user data on a server. The only local data (saved shows) is cleared by uninstalling or clearing app storage |
| Data collection is by | Google AdMob (third-party SDK), not us directly |

Google publishes an official reference for AdMob publishers filling this form out: search "AdMob Data safety section" in Play Console help — it lists the exact data types the AdMob SDK itself declares, which should match what's above.

## Store assets — status

- **App icon**: `resources/icon.png` — upscaled from the original logo, safe-zone padded for adaptive icon masking. Synced to Android/iOS.
- **Feature graphic** (Play Store banner, 1024×500): `resources/feature-graphic.png` — done.
- **Screenshots** (1080×1920): `resources/screenshots/` — 5 captured:
  1. `1-shows-neon-oni.png` — Shows tab, NEON ONI show pinned at top
  2. `2-show-card-pricing.png` — door vs. advance pricing badges
  3. `3-currency-conversion.png` — GBP conversion active
  4. `4-top-tips-phrases.png` — romaji phrase table
  5. `5-saved-filter.png` — saved-shows filter active

To recapture screenshots after a UI change: run the dev server (`npm run dev`), then in another terminal `npm run screenshots:capture`. Note iOS needs its own screenshots at 6.7" (1290×2796) and 6.5" (1284×2778) — can't be captured until there's a Mac to run the iOS build on.
