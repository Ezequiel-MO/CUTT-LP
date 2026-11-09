**Resume the Departures Board landing build: close the Task 1–3 review, review Task 5, then run Tasks 4 and 6–10 subagent-driven from the existing ledger.**

## CONTEXT

Work happens in the git worktree `/home/olive/projects/.claude/worktrees/lp-design` on branch `design-direction` (a worktree of `~/projects/lp`; Astro; no remote; nothing merged). HEAD is `d5e039c`, tree clean. The previous session hit the 200k-token context guard and handed off at a task boundary.

**The recovery map is the SDD ledger**, git-ignored but on disk: `.superpowers/sdd/2026-11-07-departures-board-landing/progress.md`. It holds the pre-flight scan table, rulings R1–R20, every task's commits, deferred minors, and a "NEXT SESSION, in order" list. Trust it plus `git log` over anything else. The same folder holds `global-constraints.md` (the binding constraints file every dispatch points at), `task-1..5-brief.md`, `task-1..5-report.md`, the review packages, and `shot.mjs` (a CDP capture helper).

**Done and verified** (implementer RED→GREEN evidence, then an opus `spec-reviewer` pass and a scoped re-review that measured in Chrome):
- Task 1 `97d23a9`, `b513ed1`: tokens, self-hosted fonts (display: Archivo at width 62; body: Archivo; mono: Red Hat Mono), board primitives, check-dist rules (a)(b)(c) and (l). `build.inlineStylesheets: 'never'`. Two steel tints plus `--muted` for contrast.
- Task 2 `56a6f61`, `bed470c`: slate top bar, four anchors, ids `services`/`destinations`/`team`/`process`, no-JS `<details>` menu, rule (d). Also adds `npm run check:layout` (`scripts/check-layout.mjs`).
- Task 3 `3e89df3`: hero sample board, five rows (Barcelona NOW, Madrid, Bilbao, Catalonia beyond Barcelona, Seville), rules (e)(f)(g), and a first-viewport check (rows end ≤ 780 px).
- Fix round 1 `6c4a15d` closed all five review findings:
  - The mobile menu now applies below 72rem (ruling R20; needs the owner's approval).
  - Hall-coloured focus rings on the red-orange buttons.
  - Localised `header.menuLabel` and `header.navLabel`.
  - check:layout gained text-contrast, focus-ring and bar/logo checks, and now runs its own `--ignore-lock` preview.

**Open:**
- **T1–T3 fix round 2 (Important):** fix round 1 introduced horizontal overflow at 375/360/320 px (`/` scrollWidth 378). The cause is `flex-shrink: 0` at `src/components/sections/Header.astro:100,116,136`. The pin is to add 360 and 375 to the widths list in `scripts/check-layout.mjs:14`. This was measured by the re-reviewer; the old commit was not rebuilt to confirm it is new.
- **Task 5 `d5e039c`** (Proof, Audience, Services, Destinations, Why on hall primitives `.hall*` in `global.css`): checks are green per the implementer. It is **not reviewed yet**. The reviewer must weigh:
  - the numbered "Why 01–04" panels against craft-floor's section-number rule;
  - a "dark pill over the Proof strip", which is probably Astro's dev toolbar in a dev-server capture: confirm on a preview build;
  - a link on `/es/` at 1440 with the default ink focus ring.
- **Not started:** Tasks 4, 6, 7, 8, 9, 10.

## TARGET FILE(S)

- `docs/superpowers/plans/2026-11-07-departures-board-landing.md`: the 10-task plan, with rules (a)–(k), execution order and review mapping. Follow it, as amended by the ledger rulings.
- `.superpowers/sdd/2026-11-07-departures-board-landing/progress.md`: the ledger (see CONTEXT). Append to it; never rewrite it.
- `.superpowers/sdd/2026-11-07-departures-board-landing/global-constraints.md`: the Global Constraints + Review Focus from the plan, the owner's 10 load-bearing details, the git rules, the screenshot helper and the dev-server note. Every dispatch points at it.
- `.impeccable/surfaces/src-components-landing-astro.md`: the spec (owner decisions, builder calls, direction contract, the authority for rulings). `PRODUCT.md`: product truth and the never-fabricate list.
- `.impeccable/mocks/decision/challenger-boarding.html`: the first-viewport layout the build must match.
- `scripts/check-dist.mjs`: static dist rules (a)–(g), (l), and a locale-summary rule that is currently **labelled "(h)"**.
- `scripts/check-layout.mjs`: browser checks over the DevTools protocol, run at 390/768/1024/1280/1440/1600 on both locales:
  - no horizontal overflow;
  - first viewport: top bar, H1 and every row end ≤ 780 px at 1280–1600 × 900;
  - bar height and logo aspect;
  - focus-ring contrast ≥ 3:1;
  - text contrast ≥ 4.5:1, or 3:1 for large text.
  Extend it by pushing onto `checks`.
- `src/styles/tokens.css` and `src/styles/global.css`: tokens, `--muted`, primitives (`.label .data .status .status--now .status--departed .rule .board-grid .wrap .display`) and the hall primitives (`.hall .hall-grid .hall-head .hall-body .hall-row .hall-rest .hall-action`).
- `src/components/sections/Hero.astro`: the board. It still has a temporary hero `.button` and `hero.micro`, both of which Task 4 moves onto the pass.
- `src/components/sections/Header.astro`: the bar plus the `<details>` menu.
- `src/i18n/{types,en,es}.ts`: typed copy. `board` exists; Task 4 adds `pass`.

## GOAL

Continue the subagent-driven run from the ledger, in the ledger's "NEXT SESSION" order:
1. T1–T3 fix round 2 and its scoped re-review.
2. The Task 5 spec-review, plus its fix loop.
3. Task 4: the boarding pass, the row → pass script and motion.
4. Tasks 6 ∥ 7, with one batched review.
5. Task 8: photos, via a `general-purpose` agent (it needs the web).
6. Task 9: the responsive pass, batched with the Task 8 review.
7. Task 10: in the order detector → `impeccable-finish-reviewer` (≤ 2 fix rounds) → whole-branch `code-reviewer` (one fix wave) → `impeccable-documenter`.

The run ends with the finish verdict recorded, and a token-bearing `DESIGN.md` plus `.impeccable/design.json`. After every task, `npm run build && npm run check:dist && npm run check:layout` is green on a draft build.

## LOAD-BEARING DETAILS

1. **Resume from the ledger, never from memory.** Tasks with an "implemented/complete" line are done: never re-dispatch them. Every new decision is a `Ruling:` line with its cost-if-wrong. The final message lists every ruling (R1–R20 and later) under "Rulings I made". Why: re-dispatching completed work is the costliest failure of this process.
2. **Never invent facts.** Every `[DATO A CONFIRMAR: …]` renders through `<Txt>` as `<mark class="todo">`. Board remarks stay placeholders until the owner supplies local tips. Rule (c) asserts it, and the launch build counts these.
3. **Red-orange `#e85830` appears only on:** the primary CTA (including a `#brief` link carrying the primary-action label, at most one per hall section, per R18), the NOW row, and a changed pass segment. Rule (b) asserts the hex appears exactly once in the CSS and 0 times in the HTML.
4. **Contrast rulings (R13, measured):**
   - Text on a red-orange fill is `var(--slate)` (4.67:1), never white (3.58:1).
   - Red-orange as small text appears only on slate.
   - Secondary text uses `var(--muted)`; slate grounds set `--muted: var(--steel-light)`.
   - Raw `--steel` passes only on paper.
   check:layout's contrast pass enforces all of this in the browser.
5. **The Task 3 DOM contract, which Task 4 consumes:**
   - `<table id="board">` with a `<caption>`;
   - `thead th scope="col"`, with body `th scope="row"` allowed (R15);
   - each row is `<tr data-board-row data-status data-destination="{option}">`;
   - the row control is `<a href="#brief" data-choose aria-label="{choose} {destination}">`;
   - each row's `option` equals a `#brief-destination` `<option>` (rule f).
   Why: the prefill silently fails otherwise, and with no JS the link still reaches the brief.
6. **Task 4 specifics:**
   - Relabel check-dist's locale-summary rule from "(h)" to a free letter before adding the plan's (h) and (i).
   - Rule (i) is whitespace-tolerant: `prefers-reduced-motion:\s*reduce` (R8).
   - The WHERE value sits in an `aria-live="polite"` region (R9).
   - The pass CTA becomes the hero's action, removing the duplicate hero `.button`.
   - Extend check-layout: at 1280–1600 × 900 the pass's segments and CTA must sit inside the viewport.
   - Add a scripted row → pass behaviour check (click a row → WHERE updated and `is-changed`; CTA → `#brief-destination` set and focus moved; under reduced motion, no running animations but the hold remains) (R10, R12).
7. **Keep every `#brief` field's** `id`, `name`, `required`, `autocomplete` and `aria-describedby` exactly as they are. The row → pass script sets `#brief-destination`, and the form will post later (P-26).
8. **Spacing glue is fragile:** Astro drops whitespace at line breaks next to `a`, `mark`, `strong`, `span`, `em` and `label`, and around "·". Keep explicit spaces or `{' '}`, or check-dist fails.
9. **The noindex gate:** `ALLOW_INDEXING=true` must keep failing while placeholders remain. The old cutt.events site is hacked, so this site must not be indexed early.
10. **Fonts are self-hosted via the Astro Fonts API**, never from Google's hosts (rule a) and never from the overused list.
11. **Photos (Task 8):** free-licence stock of real places only. Each gets an entry in `src/assets/photos/manifest.json`, and no caption implies a CUTT event (rule k). The NOW row is Barcelona, so Task 8 needs a Barcelona photo for that row.
12. **Never copy the direction contract text** into source, comments, `data-*` attributes or HTML.
13. **Parallel phases (T6 ∥ T7):**
    - Every build/check runs under `flock .superpowers/sdd/2026-11-07-departures-board-landing/build.lock -c '…'`.
    - Only one fix round that adds a check rule runs at a time (R4).
    - Task 6 may add the Departed status label, EN "Departed" / ES "Despegado" (R5), and starts only after Task 4 completes.
    - T6 and T7 must not edit `global.css` or `tokens.css`; Task 5 already shipped the shared hall primitives (R6).
14. **Captures:**
    - Use the helper `node .superpowers/sdd/2026-11-07-departures-board-landing/shot.mjs <url> <out|-> --w 390 --h 844 [--full] [--reduced-motion] [--no-js] [--eval "<js>"]`. Plain `--window-size` has a ~500 px floor.
    - Review and final captures come from a preview build: the dev server injects the Astro dev toolbar.
    - The owner may be watching `astro dev` on **:4231**: never stop it, never run `astro dev stop`.

## CONSTRAINTS

- **Stack:** Astro `~7.3.8` (Node 22). No JS framework and no new runtime dependencies. The only script is the one bundled row → pass `<script>`. Verification tooling lives in `scripts/` (repo); scratch stays in `$CLAUDE_JOB_DIR/tmp`.
- **Copy:** no changes beyond those the plan names or the rulings allow (`pass` fields; the Departed label). EN and ES stay in parity; ES uses "tú".
- **Git:**
  - Work only in this worktree; never touch `~/projects/lp`.
  - Never merge, push or `git stash`.
  - Each implementer stages only its own files, by name.
  - Commits end with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- **Process (owner's CLAUDE.md):**
  - Implementers run as `implementer`; reviews run as `spec-reviewer`. Dispatch both without a model override.
  - Every reviewer-found defect becomes an automated check (check-dist or check-layout) in the same fix round.
  - At most four subagents run at once. Fix rounds 1–3 resume the implementer, and rounds 4–5 go to a fresh, higher-tier one.
  - Do not pause between tasks.
  - If the context guard fires again, hand off at the next task boundary.
- **Owner items still open** (do not block on them): local tips, a vector logo, reply time and responder (P-03, P-04), and approval of R20 (menu below 72rem).

## HOW TO VERIFY

- **After every task:** `npm run build && npm run check:dist` prints `check:dist OK (2 page(s), draft build)`, and `npm run check:layout` prints `check:layout OK (<n> captures)`. After fix round 2, n covers 360 and 375 too.
- **Each new rule:** shown RED first (on current code or a scratch mutation of `dist/`), then GREEN, and recorded in the task report.
- **Task 4, by hand in Chrome against a preview build:**
  1. Clicking Barcelona updates WHERE and turns it red-orange.
  2. The CTA lands on `#brief` with Barcelona selected.
  3. With JS off, the row link jumps to `#brief`.
  4. With reduced motion, nothing moves but the hold remains.
  5. At 1440 × 900, the pass's top edge, segments and CTA are in view.
- **Task 9:** `.impeccable/review/{desktop,mobile,desktop-es,mobile-es}.png` at 1440 × 900 and 390 × 844, from a preview build; Spanish strings neither clip nor overlap.
- **Task 10:**
  - `.claude/skills/impeccable/scripts/impeccable detect --json dist/`: mechanical findings fixed.
  - The finish-reviewer disposition is recorded in the ledger.
  - `DESIGN.md` and `.impeccable/design.json` exist.
- **Launch build:** `ALLOW_INDEXING=true npm run build && ALLOW_INDEXING=true npm run check:dist` **fails, listing only `[DATO A CONFIRMAR` counts**. That is the correct state.

Start a new Claude Code session inside the worktree (`cd ~/projects/.claude/worktrees/lp-design && claude`) and paste this brief, so the project's impeccable hook and agents load.
