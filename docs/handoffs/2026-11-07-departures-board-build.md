**Build the CUTT/events landing in the "Departures Board" design direction by executing the committed 10-task plan, subagent-driven.**

## CONTEXT

Work happens in the git worktree `/home/olive/projects/.claude/worktrees/lp-design` on branch `design-direction`.
- It is a worktree of `~/projects/lp`, an Astro repo with no remote.
- `main` is at `b758dc8`. Nothing is merged.
- Start this session with the worktree as its working directory, so its project config and the impeccable hook load.

**Done and verified (committed, clean tree):**
- `b758dc8` and earlier: EN/ES landing copy built in Astro.
  - Typed copy lives in `src/i18n/{types,en,es}.ts`.
  - There are 15 section components in `src/components/sections/`.
  - Styles are neutral draft CSS.
  - `npm run check:dist` exists and passed at that commit.
- `3e3fb2e`: the impeccable design skill v4.8.0 is installed, project-scoped.
  - It added `.claude/skills/impeccable/`.
  - It added four agents in `.claude/agents/`, pinned to sonnet/opus per the owner's harness rules.
  - The 21 MB engine binary is gitignored; the launcher re-downloads it and checks its checksum.
  - The design hook is in `.claude/settings.local.json`, which the global gitignore excludes. It exists only in this worktree.
- `e8d9532`: `PRODUCT.md` (product truth) and two logo PNGs in `src/assets/brand/`, taken from the old cutt.events site.
- `9d10dbd` then `13ee3d0`: impeccable's direction round.
  - The dice assigned "The Running Order".
  - The owner then chose the **Departures Board** after seeing both sketches.
  - The direction contract is in `.impeccable/surfaces/src-components-landing-astro.md`. It has all six blocks: THESIS, OWN-WORLD, STORY, FIRST VIEWPORT, FORM and FINISH, with `seed:848e6e8dfa4c58f5`.
- `9d0587d`: the build plan, `docs/superpowers/plans/2026-11-07-departures-board-landing.md`.

**Not done:** no build work has started. The plan's checks are unwritten and untested, and the plan has not yet been reviewed by the owner beyond the direction choice.

## TARGET FILE(S)

- `docs/superpowers/plans/2026-11-07-departures-board-landing.md`: the 10 tasks, with file lists, interfaces, check rules (a)–(k), review focus and execution order. **Follow it.**
- `.impeccable/surfaces/src-components-landing-astro.md`: the spec. It holds the direction contract, the owner's decisions, the builder calls and the open owner items.
- `PRODUCT.md`: product truth, plus the list of facts that must never be fabricated (P-01…P-28).
- `.impeccable/mocks/decision/challenger-boarding.html`: the chosen first-viewport sketch, which is the layout the build must match.
- `src/layouts/Base.astro`: `<head>`, the noindex gate, and a roughly 200-line draft `<style is:global>` block. Task 1 deletes that block.
- `src/components/Landing.astro`: renders the 15 sections in order. Both `src/pages/index.astro` (EN) and `src/pages/es/index.astro` (ES) use it.
- `src/i18n/types.ts`: the `LandingCopy` interface. Tasks 3 and 4 add `board` and `pass` to it.
- `src/components/sections/Brief.astro`: the brief form.
  - Field ids are `brief-*`; the destination select is `#brief-destination` (`name="destination"`).
  - The destination options in `en.ts`: Barcelona, Madrid, Valencia, Málaga, Mallorca, Seville, Bilbao, Catalonia beyond Barcelona, Portugal, Other, I need recommendations.
- `scripts/check-dist.mjs`: the dist checks. Today it covers spacing glue around inline elements and "·", noindex on drafts and not on launch builds, the `.required-note` next to asterisks, and placeholders failing a launch build. The plan adds rules (a)–(k) here.
- `.claude/skills/impeccable/reference/craft-floor.md`: must be read before any UI edit.

## GOAL

Execute the plan's 10 tasks in its stated order, subagent-driven, until the page meets the Departures Board contract:
- The first viewport is a dark live board of Spanish destinations. A red-orange NOW row and a light perforated boarding pass sit at its bottom edge.
- Choosing a row writes onto the pass; the changed segment flashes red-orange and holds. The pass leads into `#brief` with the destination selected.
- Every section below uses the board grammar on a light hall ground.
- The run ends with impeccable's finish review verdict and a token-bearing `DESIGN.md` plus `.impeccable/design.json`.
- Every task ends with `npm run build && npm run check:dist` passing on a draft build.

## LOAD-BEARING DETAILS

1. **Never invent facts.** Every `[DATO A CONFIRMAR: …]` stays visible through `<Txt>` as `<mark class="todo">`, and board remarks are placeholders until the owner supplies local tips. Why: the owner's core rule (PRODUCT.md principle 1), and the launch check counts these. Plan rule (c) asserts none renders unmarked, for example inside an attribute.
2. **Red-orange `#e85830` is reserved** for the CTA, the NOW row and a changed pass segment. Why: it is the contract's discipline, and a scattered accent turns the page into the generic template. Rule (b) asserts the hex appears exactly once in the built CSS (the token).
3. **Keep the `#brief` form fields exactly as they are:** `id`, `name`, `required`, `autocomplete` and `aria-describedby`. Why: the row → pass script sets `#brief-destination`, and the form will later post somewhere (P-26).
4. **Board rows use only destination options that exist.** Each row's `option` must equal an `<option>` in that page's `#brief-destination`. Why: otherwise the prefill silently fails. Rule (f) asserts it, and EN/ES row counts must match (rule e).
5. **Every row control is `<a href="#brief" data-choose aria-label="…">`.** Why: with no JS, choosing a row must still reach the brief, and a screen reader needs a name (rule g).
6. **The `check-dist.mjs` spacing rules are fragile.** Astro drops the whitespace at line breaks next to `a`, `mark`, `strong`, `span`, `em` and `label`, and around "·". Why: a restyle that reflows inline markup trips the build. Keep explicit spaces or `{' '}`.
7. **The noindex gate must keep working.** `ALLOW_INDEXING=true` is the launch build, and it must keep failing while placeholders remain. Why: the old cutt.events WordPress site is hacked (casino spam), and this site must not be indexed before cleanup.
8. **Fonts are self-hosted via the Astro Fonts API**, never `fonts.googleapis.com`, and never from impeccable's overused list (Inter, Space Mono, IBM Plex, DM Sans and the rest; the plan has the full list). Rule (a) asserts no external font host.
9. **Photos are free-licence stock of real places only**, each with a manifest entry (`src/assets/photos/manifest.json`). No caption may imply a CUTT event. Rule (k). Task 8 needs web access, so run it in the parent session or a general-purpose agent.
10. **Never copy the direction contract** into source, comments, `data-*` attributes or the built HTML. This is impeccable's rule.

## CONSTRAINTS

- **Stack:** Astro stays pinned at `~7.3.8` (Node 22.21). No JS framework and no new runtime dependencies. The only script is the one bundled `<script>` for row → pass.
- **Copy:** no copy changes except the ones the plan names (`header.nav` reduced to four anchors, the new `board` and `pass` fields, and the `#how-we-work` → `#process` link). EN and ES stay in parity.
- **Git:** work only inside the worktree. Never run git against `~/projects/lp`, never merge to `main`, never push (there is no remote).
- **Commits:** each implementer stages only its own files, by name.
- **Process (owner's CLAUDE.md):**
  - Implementers are `implementer` (sonnet).
  - Tasks 3, 4, 5, 7 and 9 each get a `spec-reviewer` (opus) pass; Tasks 1, 2, 6 and 8 are batched into the next review.
  - A whole-branch `code-reviewer` pass comes before Task 10's documenter.
  - Every defect a reviewer finds becomes a `check-dist.mjs` rule in the same fix round.
  - At most four subagents run at once.
- **Owner items still open** (do not block on them): 6–10 local tips, a vector logo, and the reply time and responder (P-03, P-04).

## HOW TO VERIFY

- **First:** run `npm ci` once; the worktree has no `node_modules`.
- **After every task:** `npm run build && npm run check:dist` prints `check:dist OK (2 page(s), draft build)`.
- **Before Task 1 is done:** rule (b) failed first, as planned, and now passes.
- **Before Task 3 is done:** rules (e), (f) and (g) failed first, as planned, and now pass.
- **Screenshots:** run headless Chrome (`/usr/bin/google-chrome --headless=new --screenshot=<file> --window-size=1440,900 <url>`) against `npm run preview` for `/` and `/es/`, at 1440×900 and 390×844, saved into `.impeccable/review/`.
  - At 1440×900, the top bar, the H1, five board rows and the pass's top edge are all visible.
  - Spanish strings neither clip nor overlap.
- **Manual check in Chrome:**
  1. Clicking a row updates WHERE and turns it red-orange.
  2. The pass CTA lands on `#brief` with that destination selected.
  3. With JS off, the row link still jumps to `#brief`.
  4. With reduced motion on, nothing moves but the red-orange hold remains.
- **Detector:** `.claude/skills/impeccable/scripts/impeccable detect --json dist/`. Mechanical findings are fixed; the rest go to the finish reviewer.
- **Finish:** the `impeccable-finish-reviewer` disposition is recorded, and `DESIGN.md` plus `.impeccable/design.json` exist.
- **Launch build:** `ALLOW_INDEXING=true npm run build && ALLOW_INDEXING=true npm run check:dist` **fails, listing only `[DATO A CONFIRMAR` counts**. That failure is the correct state until the owner supplies the missing facts.
