---
version: 1
slug: "src-components-landing-astro"
primary_target: "src/components/Landing.astro"
related_targets: ["src/pages/index.astro","src/pages/es/index.astro"]
---

# Landing (EN `/`, ES `/es/`)

## Scope and mode

The whole landing page in both locales. Both pages render one component, `src/components/Landing.astro`. Mode: Persuade.

## Audience, job, action

International agencies, incentive houses and corporate planners use the page to decide whether CUTT is a credible local partner in Spain.

The page has one action: send a brief (`#brief`). Phone and email are the alternative route, not a competing goal. The action works in the board's own vocabulary: choosing a destination row writes it onto the boarding pass, and the pass leads into the brief.

## Proof and content

- The copy is final in `src/i18n/`. EN and ES parity is enforced by the types.
- The proof is four named cases, a named crew of five, and real places.
- Photography is licensed stock of real places for launch. Each image is tracked as a stand-in (source and licence) and is never captioned or implied to be a CUTT event.
- Placeholders stay marked, and proof blocks with nothing confirmed stay hidden. See `PRODUCT.md`.

## Physical scene

A planner sits at a desk in a daylit office, comparing three or four DMC proposals between calls and often forwarding the link to a client. Daylight forces a light page. The board is the one dark object on it: a backlit board in a bright hall.

## Chosen direction and memorable moment

**Departures Board.** On 2026-11-07 the owner chose it over the dice-assigned "The Running Order", after seeing both sketches.

The memorable moment: the visitor picks a destination on the board and it lands on their boarding pass. The changed segment flashes red-orange and holds.

## Owner decisions (2026-11-07)

- **Direction:** Departures Board.
- **Sample board:**
  - Labelled "Sample board" on the page.
  - Rows use only the destinations and programme types already in the copy.
  - Times and statuses are illustrative.
  - Each row's remark is a marked placeholder until the owner supplies a real local tip (6–10 in total).
- **Photography:** free-licence stock of real places for launch, to be replaced by CUTT's own later.
- **Logo:** the old-site logo. The landscape white-on-dark version sits on the dark board. A vector version is still to come.

## Builder calls (made by Claude; the owner may override)

- **Board scope:** the board is the first viewport, with 5–7 rows. The sections below are light "hall" panels in the board's grammar: fixed column grids, uppercase labels, tabular figures and status marks.
  - Past work is a "Departed" board using the real case dates.
  - The team is the crew manifest.
  - Destinations are the full gate list.
  - The process is the pass's segments (Brief → Proposal → Fine-tune → Delivery).
  - The FAQ is the information desk.
  - The brief form is the full boarding pass.
- **Proof and placeholders:** the content rules stay as they are.
  - Draft builds show placeholders as marked text.
  - The Trust block stays hidden until something in it is confirmed.
  - The launch check still fails while any placeholder remains.
  - The design renders marked placeholders legibly and collapses cleanly when a block or figure is removed.
- **Photography:** free-licence only (the Unsplash or Pexels licence, or Wikimedia Commons with attribution).
  - Images appear in an expanded board row and in the destinations section.
  - Each image is recorded in a manifest with its source, licence and attribution.
  - There is no visible "stand-in" label, and no caption implies a CUTT event.
- **Navigation:** the board's top bar carries four anchors (Programmes → services, Destinations, Work, Team), plus EN/ES, phone and "Request a proposal". The dead `#how-we-work` link points to the process section.
- **Labels:** the builder writes board and pass labels in both locales. The reply promise stays as `hero.micro`, with its placeholders (P-03, P-04).
- **Motion:**
  - Rows settle into rank in place on first paint, keeping each row's identity.
  - The changed pass segment flashes red-orange and holds.
  - With reduced motion, nothing moves and only the red-orange hold remains.
  - With no JS, choosing a row jumps to the brief form without prefilling it.
- **Type:** a condensed grotesk for display (destinations, gate-scale figures). One mono face only for board data, labels and the pass code. A text sans for body copy. Avoid impeccable's overused list (Inter, Space Mono, IBM Plex, DM Sans and the rest). Provisional choice: Archivo for display and body, plus one mono, chosen and self-hosted at build time.

## Still open (owner)

- 6–10 real local tips for the board rows.
- A vector logo. Only a 400 px white-on-dark PNG and a soft square PNG exist.
- Reply time and named responder (P-03, P-04).

## Direction contract

THESIS: Spain as CUTT's live departures board: destinations a planner can pick, each row carrying local detail, and the brief as the boarding pass. This refuses the category's photo hero, service-card grid and logo wall.

OWN-WORLD:
- **Colour:** hall panel ground `#e9ebe8`, paper surface `#ffffff`, logo ink `#20281c`, board slate `#1a1f1d`, steel `#6b7178` for secondary text. Logo red-orange `#e85830` is reserved for change and action.
- **Type:** condensed grotesk for destinations and gate-scale figures. Uppercase mono labels and tabular mono data. A text sans for body.
- **Parts:** fixed-column board rows, a perforated pass with labelled segments and a scannable code block, and statuses as text marks (ON TIME, NOW BOARDING, DEPARTED).
- **Finish:** square corners (4px at most), hairlines instead of shadows, and no cards except the pass.

STORY:
- The visitor scans a board of Spanish destinations and sees local detail in each row.
- They pick one, watch it land on the pass, and send the brief.
- Below the board: departed events, the crew, the full gate list and the information desk.

FIRST VIEWPORT:
- A full-bleed dark board.
- **Top bar:** white-on-dark logo, four anchors, EN/ES, phone, and a red-orange "Request a proposal".
- **Header row:** the H1, set large.
- **Five destination rows:** time, destination (display size), programme, group, remark and status. One row is in alert: NOW BOARDING.
- **Bottom edge:** the light perforated pass, with WHO, WHERE, WHEN and HOW MANY segments and a red-orange "Request a proposal" segment.

FORM: Departures Board, the catalog challenger `vernacular-ephemera-boarding-pass-and-gate-board` (rated competitive). The owner chose it over the assigned direction, my candidate 6 of 7 (The Running Order); seed:848e6e8dfa4c58f5.
- **Signature interaction:** a board row writes onto the pass.
- **Raises kept from the declined worlds:**
  - the accent is reserved for change and action (paste-up)
  - one fixed column grid governs every section (ASCII)
  - states are text marks (cutting bench)
  - one shared timeline drives motion (automata)
  - departed rows drop off the board (night sea)
- **Honest risk:** a travel cliché unless the remarks carry real local detail.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
