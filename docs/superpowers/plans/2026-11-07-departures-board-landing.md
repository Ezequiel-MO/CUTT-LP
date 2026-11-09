# Departures Board Landing Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Restyle the existing CUTT/events landing (EN `/`, ES `/es/`) into the Departures Board direction.
- The first viewport is a dark live board of Spanish destinations.
- Choosing a row writes onto a boarding pass that leads into the brief form.
- Every section below uses the board's grammar on a light "hall" ground.

**Architecture:**
- **Copy, components and layout stay as they are:** typed copy in `src/i18n/`, one section component per block, `Base.astro` layout.
- **Styles:**
  - A new `src/styles/` holds the tokens and the shared board primitives.
  - Each section owns its scoped `<style>`.
  - The draft `<style is:global>` block in `Base.astro` is removed.
- **Interaction:** one small bundled `<script>` drives the row → pass interaction. Everything else is static HTML and CSS.

**Tech Stack:** Astro `~7.3.8` (static), Astro's built-in Fonts API and `astro:assets` images, plain CSS. No JS framework and no new runtime dependencies.

**Spec:** `.impeccable/surfaces/src-components-landing-astro.md` (direction contract and builder calls) and `PRODUCT.md` (product truth). Read both before any task.
- Layout reference: `.impeccable/mocks/decision/challenger-boarding.html`.
- Craft bar: the reference images at `https://impeccable.style/worlds/cards/vernacular-ephemera-boarding-pass-and-gate-board.webp` and `…-hero.webp`. They set the level of finish, never the layout.

## Global Constraints

- **Worktree:** `/home/olive/projects/.claude/worktrees/lp-design`, branch `design-direction`.
  - Run `npm ci` once before the first build; the worktree has no `node_modules`.
  - Never run git against `~/projects/lp`.
- **Tokens, verbatim from the spec:**

  | Token | Value |
  |---|---|
  | hall ground | `#e9ebe8` |
  | paper surface | `#ffffff` |
  | ink | `#20281c` |
  | board slate | `#1a1f1d` |
  | steel | `#6b7178` |
  | alert | `#e85830` |

- **Alert colour:** `#e85830` is reserved for change and action: the primary CTA, the NOW row, and a changed pass segment. It is never decoration, never a background field elsewhere, and never a second accent.
- **Type:**
  - A condensed grotesk for display, one mono for labels, data and the pass code, and a text sans for body.
  - Never use Inter, Space Mono, IBM Plex, DM Sans, Space Grotesk, Outfit, Plus Jakarta Sans, Instrument Sans, Fraunces, Playfair, Cormorant, Lora, Syne, Newsreader or Crimson.
  - Self-host the fonts via the Astro Fonts API (read `https://docs.astro.build/en/guides/fonts/` first). Never use `fonts.googleapis.com` or `fonts.gstatic.com`.
- **Shapes:** square corners (4px at most), hairlines instead of shadows, and no cards except the pass.
- **Motion:**
  - Animate only `transform` and `opacity`.
  - Never `transition: all`.
  - Content is visible with no animation running.
  - `prefers-reduced-motion: reduce` removes all movement.
- **Copy and facts:**
  - No invented facts.
  - Every `[DATO A CONFIRMAR: …]` stays visible, rendered through `<Txt>` as `<mark class="todo">`.
  - EN and ES stay structurally identical, enforced by `src/i18n/types.ts`.
  - New UI labels are written in both locales. The ES copy uses "tú".
- **Contract text:** the direction contract is never copied into source, comments, `data-*` attributes or the built HTML.
- **Impeccable:** before any UI edit, read `.claude/skills/impeccable/reference/craft-floor.md`.
- **Checks:** run `npm run build && npm run check:dist` after every task (a draft build must pass). A launch build (`ALLOW_INDEXING=true`) is expected to fail while placeholders remain.
- **Commits:** stage only your task's files, by name. End each commit message with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## Review Focus

1. **Spanish lengths:** `/es/` labels and destinations ("Reuniones y congresos", "Cataluña más allá de Barcelona") must fit the board and the pass at 1440 and 390 px without clipping or overlap. Pinned by the `/es/` screenshots in Task 9.
2. **Keyboard and screen readers:** each board row is reachable by Tab, its control has an accessible name (for example "Choose Barcelona"), and the table has a caption and `th scope="col"` headers. Pinned by the Task 3 check.
3. **No JavaScript:** choosing a row still reaches the brief, because every row control has `href="#brief"`. Pinned by the Task 3 check.
4. **Placeholders and removed blocks:** a placeholder remark still reads as a marked row, and when a block is hidden (Trust today) the page shows no gap or orphaned rule. Pinned by the Task 1 placeholder check and the Task 6 screenshot.
5. **Reduced motion:** with `prefers-reduced-motion: reduce`, nothing moves, but a changed pass segment still holds its red-orange. Pinned by the Task 4 CSS check and the manual check.

---

### Task 1: Foundations: tokens, fonts, base styles, guard checks

**Files:**
- Create: `src/styles/tokens.css` (the six tokens above as custom properties, plus spacing and type scales)
- Create: `src/styles/global.css`, holding:
  - reset and base type;
  - the `mark.todo` style (legible on both slate and paper);
  - the board primitives that Tasks 3–7 consume (Interfaces below).
- Modify: `src/layouts/Base.astro`. Delete the draft `<style is:global>` block, import the two stylesheets, and add the Fonts API `<Font>` tags in `<head>`.
- Modify: `astro.config.mjs` (font families)
- Modify: `scripts/check-dist.mjs`. It also reads `dist/**/*.css`, and gains three rules.

**Interfaces:**
- Produces these custom properties:
  - colours: `--hall`, `--paper`, `--ink`, `--slate`, `--steel`, `--alert`
  - fonts: `--font-display`, `--font-mono`, `--font-text`
- Produces these utility classes:
  - `.label`: uppercase mono label
  - `.data`: tabular mono figures
  - `.status`, `.status--now`, `.status--departed`: text marks
  - `.rule`: hairline
  - `.board-grid`: a fixed column grid; children set their own column count through `--cols`
- Produces in `check-dist.mjs`: a `cssFiles` list next to the HTML files, for later rules.

- [ ] **Step 1: Add the three guard rules to `scripts/check-dist.mjs`.** Each failure line names its rule.
  - (a) No page links a font from `fonts.googleapis.com` or `fonts.gstatic.com`.
  - (b) Across all built CSS, the literal `#e85830` (case-insensitive) appears exactly once. That one occurrence is the token definition; every other use must go through `var(--alert)`.
  - (c) Every `[DATO A CONFIRMAR` in the HTML is immediately preceded by `<mark class="todo">`.
- [ ] **Step 2: Run the checks against the current build.** Run `npm ci && npm run build && npm run check:dist`.
  - Expected: rule (b) fails, because the hex isn't present yet.
  - If rule (c) already fails on existing markup (for example the WhatsApp link from `src/data/site.ts`), stop and report it to the parent with the failing context. Do not change that behaviour in this task.
- [ ] **Step 3: Build the foundation.** Add the tokens, the fonts and `global.css`, and remove the draft block. The page must stay legible unstyled-by-section: system flow on the hall ground, with no element hidden.
- [ ] **Step 4: Verify.** Run `npm run build && npm run check:dist`. Expected: `check:dist OK (2 page(s), draft build)`.
- [ ] **Step 5: Commit** `src/styles/*`, `src/layouts/Base.astro`, `astro.config.mjs` and `scripts/check-dist.mjs`.

### Task 2: Board top bar and on-page navigation

**Files:**
- Modify: `src/components/sections/Header.astro`, so the header becomes the board's top bar on `--slate`. It holds:
  - the logo: `src/assets/brand/cutt-logo-landscape-negative-400.png` via `<Image>`, about 28–32 px tall, `alt="CUTT/events"`;
  - four anchors;
  - the EN/ES switch;
  - the phone link;
  - the CTA, in `--alert`.
- Modify: `src/i18n/en.ts` and `src/i18n/es.ts`. `header.nav` becomes exactly four links:
  - Programmes → `#services`
  - Destinations → `#destinations`
  - Work → `#work`
  - Team → `#team`
  - In ES: Programas, Destinos, Proyectos, Equipo.
- Modify the sections that need ids: `Services.astro` (`id="services"`), `Destinations.astro` (`id="destinations"`), `Team.astro` (`id="team"`), `Process.astro` (`id="process"`). `#work` and `#brief` already exist; check before adding.
- Modify: the audience link in `en.ts` and `es.ts`: `#how-we-work` → `#process`.
- Modify: `scripts/check-dist.mjs` (one new rule).

**Interfaces:**
- Consumes: Task 1 tokens and `.label`.
- Produces: section ids `services`, `destinations`, `work`, `team`, `process`, `brief`.

- [ ] **Step 1: Add rule (d).** Every `href="#x"` on a page has a matching `id="x"` on the same page. Also, `<header>` contains exactly four `nav a[href^="#"]` links.
- [ ] **Step 2: Run the checks.** Run `npm run build && npm run check:dist`. Expected: FAIL on `#how-we-work` and on the nav count.
- [ ] **Step 3: Implement the top bar, the ids and the nav copy.**
  - Below 48rem: show the logo, the CTA and a no-JS `<details>` menu that holds the anchors, EN/ES and the phone.
- [ ] **Step 4: Verify.** Run `npm run build && npm run check:dist`. Expected: OK.
- [ ] **Step 5: Commit.**

### Task 3: The hero board

**Files:**
- Modify: `src/i18n/types.ts`. Add `board` to `LandingCopy` (shape below).
- Modify: `src/i18n/en.ts` and `src/i18n/es.ts`. Add the board data. The rows:
  - five rows, labelled as a sample;
  - destinations only from the destination options above;
  - times are illustrative;
  - exactly one row has `status: 'now'`, and no hero row is ever departed (departed events live on the Work section's "Departed" board, Task 6);
  - every `remark` is `[DATO A CONFIRMAR: consejo local …]` until the owner supplies a tip;
  - `group` is `150–300` only for Barcelona, Madrid or Bilbao incentive rows, which the copy states; otherwise `—`.
- Modify: `src/components/sections/Hero.astro`.
  - The section is full-bleed `--slate`.
  - The H1 is set large in the board's header row, with `hero.sub` under it.
  - A `<table>` holds the board, with a `<caption>` showing `board.label`.
  - `hero.secondary` stays as a quiet link.
- Modify: `src/components/Landing.astro`. Pass `board` into Hero.
- Modify: `scripts/check-dist.mjs` (rules e–g).

**Interfaces:**
- Produces this type, added to `LandingCopy`:
  ```ts
  board: {
    label: string;
    choose: string;          // row control verb: "Choose" / "Elegir"
    columns: { time: string; destination: string; programme: string; group: string; remark: string; status: string };
    rows: {
      time: string;
      destination: string;   // display name
      option: string;        // equals one of brief.fields.destination.options in the same locale
      programme: string;
      group: string;
      remark: string;
      status: 'on-time' | 'now';
      statusLabel: string;
    }[];
  };
  ```
- Produces this DOM contract, used by Tasks 4 and 8:
  - `<table id="board">`
  - each row: `<tr data-board-row data-status="…" data-destination="{option}">`
  - each row control: `<a href="#brief" data-choose aria-label="{board.choose} {destination}">` inside the destination cell
- Produces this signature: `<Hero copy={copy.hero} board={copy.board} />`

- [ ] **Step 1: Add rules (e), (f) and (g).**
  - (e) Each page's `#board` has 5–7 `[data-board-row]` rows, exactly one with `data-status="now"`. EN and ES have the same row count.
  - (f) Every row's `data-destination` equals the text of an `<option>` in that page's `#brief-destination`.
  - (g) `#board` has a `<caption>`, every header cell is `th scope="col"`, and every `[data-choose]` has `href="#brief"` and a non-empty `aria-label`.
- [ ] **Step 2: Run the checks.** Expected: FAIL, because there is no board yet.
- [ ] **Step 3: Implement the type, the data and the Hero markup and styles.**
  - Destinations are set in the display face at gate scale.
  - The NOW row uses `.status--now` and `--alert`.
  - The remark column uses the text face, with placeholders through `<Txt>`.
- [ ] **Step 4: Verify.** Run `npm run build && npm run check:dist`. Expected: OK.
- [ ] **Step 5: Screenshot.** Run `google-chrome --headless=new --screenshot=… --window-size=1440,900` against `npm run preview` for `/` and `/es/`.
  - Compare against the FIRST VIEWPORT block and the layout reference.
  - The top bar, the H1 and all five rows are visible at 1440×900, leaving room at the bottom edge for the pass (Task 4).
- [ ] **Step 6: Commit.**

### Task 4: The boarding pass, row → pass, and board motion

**Files:**
- Modify: `src/i18n/types.ts`, `en.ts` and `es.ts`. Add `pass` to `LandingCopy` (shape below).
- Create: `src/components/Pass.astro`. A light, perforated pass on `--paper` at the board's bottom edge, with:
  - four labelled segments: WHERE, WHO, WHEN, HOW MANY;
  - a scannable code block (decorative, `aria-hidden`);
  - `hero.micro` (the reply promise);
  - a CTA segment in `--alert` linking to `#brief`.
- Modify: `src/components/sections/Hero.astro`, to render `<Pass>` and hold the single `<script>`. The script:
  - on a `[data-choose]` click, prevents the jump, writes the row's destination into the WHERE segment, and adds `is-changed` to that segment;
  - on the pass CTA, sets `#brief-destination` to the chosen option, scrolls to `#brief` and focuses the first empty required field;
  - with no JS, does nothing: the links already go to `#brief`.
- Modify: `scripts/check-dist.mjs` (rules h–i).

**Interfaces:**
- Consumes: the Task 3 DOM contract.
- Produces this type, added to `LandingCopy`:
  ```ts
  pass: { label: string; segments: { where: string; who: string; when: string; count: string }; cta: Link };
  ```
  `cta.href` is `#brief`.
- Produces this DOM contract: `#pass [data-pass-segment="where|who|when|count"]` and the class `is-changed`.

- [ ] **Step 1: Add rules (h) and (i).**
  - (h) Each page has `#pass` with exactly four `[data-pass-segment]` elements, and its CTA has `href="#brief"`.
  - (i) The built CSS contains `prefers-reduced-motion: reduce` and no `transition: all` / `transition:all`.
- [ ] **Step 2: Run the checks.** Expected: FAIL (no pass yet).
- [ ] **Step 3: Implement the pass, the script and the motion.**
  - **Row settle:** on first paint, a transform and opacity ease-out of 300–450 ms, staggered by row index through `--i`.
  - **Changed segment:** flashes once, then holds `--alert`.
  - **Reduced motion:** no transforms; the hold remains.
- [ ] **Step 4: Verify.**
  - Run `npm run build && npm run check:dist`. Expected: OK.
  - Then check by hand in Chrome at `npm run preview`:
    1. Clicking "Barcelona" updates WHERE and turns it red-orange.
    2. The CTA lands on `#brief` with Barcelona selected.
    3. With JS disabled, the row link jumps to `#brief`.
    4. At 1440×900, the pass's top edge, with its segments and CTA, is inside the first viewport.
- [ ] **Step 5: Commit.**

### Task 5: Hall sections A: Proof, Audience, Services, Destinations, Why

This task is built first and handed to Tasks 6 and 7 as the worked example of the hall grammar.

**Files:**
- Modify: `Proof.astro`, `Audience.astro`, `Services.astro`, `Destinations.astro` and `Why.astro` in `src/components/sections/`. Each gets a scoped `<style>` and uses the Task 1 primitives.
  - **Proof:** a one-line board footer strip of figures in `.data`. Placeholder figures stay marked.
  - **Audience:** a three-column manifest; no cards.
  - **Services:** programme types as board rows with their links.
  - **Destinations:** the full gate list (Spain, Catalonia, beyond Spain). The ICCA stat stays with its source link and its unverified mark.
  - **Why:** four pillars as numbered gate panels, with hairlines and no cards.
- No copy changes.

**Interfaces:** consumes Task 1 primitives and tokens; produces nothing new.

- [ ] **Step 1: Restyle the five sections on `--hall`.** They share one column grid (`.board-grid`) and put a section label in the first column. Heading spacing: more above than below.
- [ ] **Step 2: Verify.** Run `npm run build && npm run check:dist`. Expected: OK.
- [ ] **Step 3: Screenshot** the full page at 1440 and 390 for `/` and `/es/`. Confirm there are no cards, shadows or alert-coloured decoration, and that the placeholders read.
- [ ] **Step 4: Commit.**

### Task 6: Hall sections B: Process, Work, Trust, Team, Resources, FAQ, Footer

**Files:**
- Modify: `Process.astro`, `Work.astro`, `Trust.astro`, `Team.astro`, `Resources.astro`, `Faq.astro` and `Footer.astro`, each with a scoped `<style>`, following Task 5's diff.
  - **Process:** the four steps as pass segments (Brief → Proposal → Fine-tune → Delivery).
  - **Work:** a "Departed" board. Rows show the real case names, places and dates from the copy, with status DEPARTED; the fifth (placeholder) case stays marked.
  - **Trust:** keeps its existing hide-when-unconfirmed behaviour. Verify the hidden state leaves no gap.
  - **Team:** a crew manifest of name, role and languages.
  - **Resources:** a list with the download.
  - **FAQ:** an information desk; keep `<details>`.
  - **Footer:** on `--slate`, closing the page.

**Interfaces:** consumes Task 1 primitives and Task 5's patterns.

- [ ] **Step 1: Restyle the seven sections.**
- [ ] **Step 2: Verify.** Run `npm run build && npm run check:dist`. Expected: OK.
- [ ] **Step 3: Screenshot** at 1440 and 390 for both locales. Confirm the Trust area leaves no empty band or orphaned rule.
- [ ] **Step 4: Commit.**

### Task 7: The brief as the full boarding pass

**Files:**
- Modify: `src/components/sections/Brief.astro` (scoped `<style>`). The form becomes a paper pass with labelled segments: who you are, where, when, how many, programme and budget, message and attachment, consent.
  - Keep every field's `id`, `name`, `required`, `autocomplete` and `aria-describedby` exactly as they are.
  - Keep the `.required-note`, the pending notice and the email/phone/WhatsApp aside.
  - The submit button is `--alert`.
- No copy changes.

**Interfaces:** consumes `#brief-destination` (which Task 4 sets) and the Task 1 primitives.

- [ ] **Step 1: Add rule (j).** Every `input`, `select` and `textarea` inside `#brief` (except hidden ones) has a `<label for>` matching its id.
- [ ] **Step 2: Run the checks.** Expected: PASS if the markup is already labelled. This is a guard. If it fails, the labels are the fix.
- [ ] **Step 3: Restyle the form.**
- [ ] **Step 4: Verify.** Run `npm run build && npm run check:dist` (OK), then tab through the form in Chrome at 1440 and 390.
- [ ] **Step 5: Commit.**

### Task 8: Photography (free-licence stock of real places)

Run this task in the parent session, or in a `general-purpose` agent, because licence judgment needs web access.

**Files:**
- Create: `src/assets/photos/` with 4–6 images of places already in the copy: Barcelona, Madrid, Valencia, Bilbao, the Monastery of Sant Benet, and Catalan wine country or industrial heritage. Use only the Unsplash licence, the Pexels licence, or Wikimedia Commons (CC BY or CC BY-SA, with attribution).
- Create: `src/assets/photos/manifest.json`. One entry per file: `file`, `place`, `sourceUrl`, `author`, `licence`, `attribution`.
- Modify:
  - `Destinations.astro`: photos beside the gate list.
  - `Hero.astro`: the NOW row shows its destination photo inside the row, at about 160–240 px tall on desktop.
  - Use `<Image>`/`<Picture>` from `src/`, never `public/`. The hero image gets `loading="eager"` and `fetchpriority="high"`.
- Modify: `scripts/check-dist.mjs` (rule k).

- [ ] **Step 1: Add rule (k).**
  - Every `<img>` on a page has `alt`, `width` and `height`, and no `src` on an external host.
  - Every file in `src/assets/photos/` (except `manifest.json`) has a manifest entry with non-empty `sourceUrl` and `licence`.
- [ ] **Step 2: Source the images.** Download each into its own new folder first and check its licence page. Then copy it into `src/assets/photos/` and add its manifest entry.
- [ ] **Step 3: Place the images.** No caption implies a CUTT event; captions name the place only.
- [ ] **Step 4: Verify.** Run `npm run build && npm run check:dist`. Expected: OK.
- [ ] **Step 5: Embed provenance.** Run `.claude/skills/impeccable/scripts/impeccable embed-prompt --scan src/assets/photos` and clear what it reports by embedding each image's origin.
- [ ] **Step 6: Commit.**

### Task 9: Responsive pass

**Files:** the section components and `src/styles/global.css`, wherever a breakpoint fix lands.
- **Board columns drop by priority:** remark first, then group, then programme. Time, destination and status always stay.
- **Pass:** segments stack on narrow screens, with the CTA full-width.
- **Widths to check:** 1600, 1440, 1280, 1024, 768 and 390. Nothing that is in the first viewport at 1440 falls out of it at 1280–1600.

- [ ] **Step 1: Capture both locales.** Run headless Chrome for `/` and `/es/` at 1440×900 and 390×844, saving to `.impeccable/review/desktop.png`, `mobile.png`, `desktop-es.png` and `mobile-es.png`. Settle or disable entrance motion before capturing.
- [ ] **Step 2: Fix in one batch.** Fix clipping, overlap and wrapping in a single round, then recapture once.
- [ ] **Step 3: Verify.** Run `npm run build && npm run check:dist`. Expected: OK.
- [ ] **Step 4: Commit** the code and the review captures.

### Task 10: Finish: detector, finish review, DESIGN.md

**Files:**
- Create: `DESIGN.md` and `.impeccable/design.json`, written by the shipped documenter.
- Fixes: whatever the reviewer returns.

- [ ] **Step 1: Run the detector.** Run `.claude/skills/impeccable/scripts/impeccable detect --json dist/` and fix what is mechanical. Note that uppercase mono labels are the chosen world's grammar, not a defect to remove.
- [ ] **Step 2: Spawn the finish reviewer.** Spawn `impeccable-finish-reviewer` fresh, with:
  - the request and the spec paths;
  - the `.impeccable/review/*.png` paths;
  - the remaining detector findings;
  - `.claude/skills/impeccable/reference/craft-floor.md`;
  - the layout reference, named as the critique reference.

  Act on its disposition word, as `new-work.md` section 7 describes, with at most two fix rounds.
- [ ] **Step 3: Spawn the documenter.** Spawn `impeccable-documenter` with the project root, `src/components/Landing.astro`, the spec, `PRODUCT.md` and `.claude/skills/impeccable/reference/document.md`.
  - Expected: a token-bearing `DESIGN.md` and `.impeccable/design.json`.
- [ ] **Step 4: Final verification.**
  - Run `npm run build && npm run check:dist`. Expected: OK.
  - Run `ALLOW_INDEXING=true npm run build && ALLOW_INDEXING=true npm run check:dist`. Expected: FAIL, listing only `[DATO A CONFIRMAR` counts. That failure is correct until the owner supplies the missing facts.
- [ ] **Step 5: Commit.**

## Execution notes

- **Order:**
  1. Tasks 1, 2 and 3 run in sequence (2 and 3 share `en.ts`, `es.ts` and `types.ts`).
  2. Task 4 follows Task 3.
  3. Task 5 runs alongside Task 4: disjoint files, with styles scoped per section.
  4. Tasks 6 and 7 run in parallel after Task 5, using its diff as the example.
  5. Task 8 follows Tasks 4 and 5.
  6. Then Task 9, then Task 10.
- **Reviews:** layout is the risk class. Tasks 3, 4, 5, 7 and 9 each get a `spec-reviewer` pass against the spec. Tasks 1, 2, 6 and 8 are batched into the next review. A whole-branch `code-reviewer` pass comes before Task 10's documenter.
- **Defects:** every defect a reviewer finds becomes a `check-dist.mjs` rule in the same fix round.
