# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary (confirmed by the owner, 2026-11-07), weighted equally:

- **International agencies**: they own the end client and need a trusted local ground team in Spain.
- **Incentive houses**: running incentive programmes of roughly 150–300 participants (Barcelona, Madrid, Bilbao, Milan).
- **Corporate planners**: in-house planners organising board meetings through international conferences, sometimes with event websites, registration and hybrid streaming.

Secondary: associations and congresses. Most of CUTT's current case evidence comes from this group (Spanish medical and professional associations, guilds), so today's proof does not yet match the primary buyers.

Their job on this page: decide whether CUTT is a credible local partner for a programme in Spain, and send a brief (RFP).

## Product Purpose

CUTT/events is a boutique DMC (destination management company): it designs and runs incentive travel, meetings and congresses, team building, and special events and gala dinners in Spain, with other Southern European destinations on request. The landing page exists to turn a qualified planner into a submitted brief. Success means more and better-qualified briefs from the three primary buyer types. Every call to action leads to the brief form (`#brief`).

## Positioning

An honest boutique, not a "leader". In the category, Spanish DMC sites share one skeleton (a "DMC + place" hero, a service grid, a logo wall, an office map, a generic form) and lean on scale claims and superlatives. CUTT's claims are:

- Local knowledge: the same local suppliers for nearly 20 years (founded 2007).
- The partners run the event themselves. *Unconfirmed: P-15.*
- A proposal you can follow: itemised budgets from CUTT's own software, from quote to invoice. *Unconfirmed: P-16.*
- Events with purpose: CSR team building, and venues beyond the obvious (for example the Monastery of Sant Benet).
- Catalonia beyond Barcelona: monasteries, wineries, industrial heritage. *Scope unconfirmed: P-17.*

Research cited in the copy proposal (SITE pulse, May 2026): planners rank local knowledge and reputation/relationships highest, and technology and scale lowest.

## Operating Context

- Buyers evaluate several DMCs per programme and compare proposals. CUTT's reply time and first-proposal time are part of the promise (P-03, P-04, still to confirm).
- International buyers read English (`/`); Spanish buyers read `/es/`. The Spanish copy uses "tú" (P-27, owner decision still open).
- The brief form collects name, work email, company, destination, participants, approximate dates and consent (required). Role, programme type, budget range, phone/WhatsApp, a message and an attachment are optional. The form has no destination yet (P-26).
- Direct routes: phone +34 647 80 11 60 and hola@cutt.events. The WhatsApp number is still missing (P-06).

## Capabilities and Constraints

- Founded 2007 in Valencia as Cutting Edge Events, with a Barcelona office since around 2010. Barcelona is the hub.
- Small team: three partners plus freelancers (Montse Miranda, Oliver Martinez, Minerva Martinez, Cristina Peula, Adriana Martínez).
- Destinations: Barcelona, Madrid, Valencia, Málaga, Mallorca, Seville, Bilbao. Lisbon, Porto, Andorra, Milan, Rome and Vienna on request. Geographic scope wording (P-20) is still an owner decision; the H1 currently commits to Spain.
- Static Astro site, Astro pinned to `~7.3.8` (Node 22.21), no JS framework. EN and ES copy are typed and must stay structurally identical (`src/i18n/`).
- Launch gate: drafts emit `noindex`, and `npm run check:dist` fails a launch build (`ALLOW_INDEXING=true`) while any `[DATO A CONFIRMAR]` placeholder remains. The same check flags missing spaces around inline elements and "·" separators.
- Sub-pages linked from the landing (service and city pages) do not exist yet.

## Brand Commitments

- Name: **CUTT/events** (with the slash). Alternate name: Cutting Edge Events. Registry name: "Cutting-edge Events S.L." (legal name to confirm, P-26).
- Logo (binding, owner 2026-11-07): the CUTT/events logo from the old cutt.events site. Use it as-is for now; the owner may supply other versions. Files on hand:
  - `src/assets/brand/cutt-logo-landscape-negative-400.png`: 401×62 PNG, white "CUTT" with a red-orange slash and "events", for dark grounds. Source: `cutt.events/wp-content/uploads/2021/09/cropped-CUTT-LOGO-LANDSCAPE-RGB-MAIN-NEGATIVE-400px.png`.
  - `src/assets/brand/cutt-logo-square-positive.png`: 1181×1181 PNG, stacked "CUTT/" over "events", near-black and red-orange on transparent. It is soft, upscaled from a small original. Source: `cutt.events/wp-content/uploads/2021/09/cutt-logo-png.png`.
  - Colours measured from the logo files: near-black ≈ `#20281c`, red-orange ≈ `#e85830`. These belong to the logo. Whether they extend to the page palette is a design decision, not yet made.
  - A vector logo (SVG/PDF) is missing. Ask the owner before the launch build.
- Voice: honest boutique. No superlatives, no scale claims, no invented proof. Tagline in use: "Corporate events with purpose, style and local soul."

## Evidence on Hand

- Named cases (copy in `src/i18n/`): XVI Congress of Myasthenia (Madrid, Feb 2023); Gremi de Jardiners forum (Mollerussa, 18–19 Mar 2024); ASEM Congress 2024 (Madrid); Viles Florides Gala 2025 (Sant Fruitós de Bages). Participant counts and client authorisation are still to confirm (P-08).
- A named team of five, with roles. Team photos and bios are missing (P-23).
- Photography: none in the repo. The old photos are 2019–2023 phone captures (P-24). **Decision (owner, 2026-11-07): use licensed stock of real places for launch, tracked internally as stand-ins, and replace with CUTT's own photography later.** Stock must never be presented as CUTT's own events.
- Absent, and not to be fabricated: total events delivered (P-01), an incentive case of 150–300 participants (P-09), testimonials (P-10), client logos (P-11), memberships (P-12), licence/insurance/certifications (P-13), Google rating (P-14), guide content (P-25), and the ICCA statistic until verified (P-28). Blocks that depend on these stay hidden or clearly marked until confirmed.

## Product Principles

1. **Prove, don't claim.** Only confirmed facts ship. Placeholders stay visibly marked and removable, and they are never filled with plausible-looking proof.
2. **Boutique honesty beats scale.** A small partner-led team with long local relationships is the offer. It is never dressed up as a large operator.
3. **Local knowledge is the product.** The page should show places and know-how a directory could not, not only name them.
4. **One action.** Everything leads to the brief. Direct contact (phone, email) is the alternative route, not a competing goal.
5. **Bilingual parity.** EN and ES are equal products. Neither is a translation afterthought.
