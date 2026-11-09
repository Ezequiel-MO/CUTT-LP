**Resume the Departures Board landing build (session 4): run Task 8c and Task 9, then one batched review over 8b, 8c and 9, then the Task 10 finish. Drive it subagent-driven from the existing ledger.**

## CONTEXT

Work happens in the git worktree `/home/olive/projects/.claude/worktrees/lp-design` on branch `design-direction`. It is a worktree of `~/projects/lp` (Astro); it has no remote and nothing is merged. HEAD is `c48c1eb` and the tree is clean. Session 3 hit the 200k-token context guard and handed off at a task boundary with no agent in flight.

**The recovery map is the SDD ledger**, which is git-ignored but on disk: `.superpowers/sdd/2026-11-07-departures-board-landing/progress.md`.
- It holds the pre-flight scan and rulings R1–R47 (plus R30a and R31a).
- It records every task's commits and fix rounds, and every deferred minor (tagged "→ Task 9", "→ finish review", or plain "deferred").
- It ends with a **"NEXT SESSION (session 4), in order"** list. Trust the ledger plus `git log` over anything else.

The same folder holds:
- `global-constraints.md`, which every dispatch points at;
- `task-N-brief.md` and the addenda (`task-4-addenda.md`, `task-6-addenda.md`, `task-7-addenda.md`, `task-8b-addenda.md`), whose rulings override the briefs;
- the task reports and review packages;
- `shot.mjs`, a CDP capture helper;
- `photos/`, the 8a sourcing output.

**Done, reviewed clean.** Each task was verified by an opus `spec-reviewer` plus scoped re-reviews that measured in Chrome.
- **Tasks 1–3, 5:** done in earlier sessions. The shared hall primitives are described in the "Shared primitives" section of `task-5-report.md`.
- **Task 4** (`a4f8c7d..4b99652`, fix round 1 done this session):
  - reduced motion jumps straight to `#brief`;
  - the behaviour check now catches a reverted `preventDefault` or first-empty-field;
  - rule (h) ends at the pass's `</section>`;
  - the barcode sits flush right;
  - the hero intro is a single column.
- **Task 6** (6a Process/Work/Trust, 6b Team/Resources/FAQ/Footer; `9ef767f..d5540c5`):
  - Trust renders nothing while all its content is placeholders (R38), guarded by check-dist rule (o).
  - The Footer moved off slate onto the light hall ground (R46).
  - New check-layout pins: trust gap/doubled rule, hairline span, footer, form-field focus.
- **Task 7** (`b25c8b5`, `809ddb8`): the brief form is a paper pass in seven labelled segments (R44). The first four reuse the hero pass labels. It has rule (j) and a scoped style; rule (f)'s regex now accepts attributed `<option>`s.

**Built, not reviewed: Task 8b** (`c48c1eb`). Its review is batched with 8c and 9 (R47).
- Six Wikimedia Commons photos are in `src/assets/photos/`, with `manifest.json` (including `licenceUrl`); embed-prompt reports "6 rasters, 0 missing".
- The i18n file has a `photos` map plus a credit label, and there is a reusable `src/components/PhotoCredit.astro`.
- Rule (k) is in place.
- The Barcelona band in the NOW row measures 325×72; the pass bottom is 822/826/889 at 1280/1440/1600×900.
- The R42 pin is in place.
- Report: `task-8b-report.md`.
- Its concerns are carried as named risks (see GOAL).

**Not started:** Task 8c (Destinations photos), 9, 10.

Verified by the controller at handoff on `c48c1eb`: `check:dist OK (2 page(s), draft build)` and `check:layout OK (18 captures)`.

## TARGET FILE(S)

- **The plan:** `docs/superpowers/plans/2026-11-07-departures-board-landing.md`, the 10-task plan as amended by the ledger rulings.
- **The ledger:** `.superpowers/sdd/2026-11-07-departures-board-landing/progress.md`. Append to it; never rewrite it.
- **Photo rulings:** `.superpowers/…/task-8b-addenda.md` holds R40 (a visible credit beside each photo, with links to the source and the licence), R42 (the NOW-row photo yields to the first viewport) and R43 (alt text and captions come from i18n in both locales). Its "Destinations" bullet is 8c's spec.
- **The spec** is the authority for rulings: `.impeccable/surfaces/src-components-landing-astro.md`, `PRODUCT.md`, and `.impeccable/mocks/decision/challenger-boarding.html` (the first-viewport layout).
- **Components:**
  - `src/components/sections/Destinations.astro`: the gate list on the hall grid. 8c adds the photos here.
  - `src/components/sections/Hero.astro`: the board, the NOW-row image, and the single bundled row → pass `<script>`.
  - `src/components/PhotoCredit.astro`: the credit line.
- **Copy:** `src/i18n/{types,en,es}.ts` holds the typed copy (`pass`, `work.departed`, `photos`, the credit label).
- **`scripts/check-dist.mjs`:** rules (a)–(o).
- **`scripts/check-layout.mjs`:** runs Chrome over CDP at 320–1600 on both locales. Its row → pass behaviour check must stay the **last** registered check.

## GOAL

Continue the subagent-driven run in the ledger's "NEXT SESSION (session 4)" order:

1. **Task 8c** (`implementer`): the Destinations photos beside the gate list, using R40 credits via `PhotoCredit.astro` and R43 alt text and captions.
2. **Task 9** (`implementer`; split it if it runs past about 60 tool calls):
   - the responsive pass;
   - the four `.impeccable/review/*.png` captures;
   - every "→ Task 9" deferred minor in the ledger.
3. **One batched `spec-reviewer` pass over 8b + 8c + 9**, then its fix loop. Named risks:
   - the NOW-row `th`'s accessible name now includes the image alt;
   - the credit sits on the "Sample board" caption line, above the board;
   - the image ships uncropped at 1200×480 and CSS `object-position: 50% 70%` does the crop, because Astro's position crop errored;
   - rule (k) exempts the logo alt "CUTT/events" by exact match;
   - check the alt copy against the actual photos;
   - check the R42 sizes.
4. **Task 10, per R7:**
   1. the detector;
   2. `impeccable-finish-reviewer`, with at most 2 fix rounds;
   3. a whole-branch `code-reviewer` over every deferred-minor and parked line, with one fix wave;
   4. `impeccable-documenter`;
   5. the final checks.

The run ends with the finish verdict recorded, plus a token-bearing `DESIGN.md` and `.impeccable/design.json`.

## LOAD-BEARING DETAILS

1. **Resume from the ledger, never from memory.** A task with a `complete` line is done; never re-dispatch it. Every new decision is a `Ruling:` line with its cost if wrong. The final message lists every ruling (R1–R47, R30a, R31a and later) under "Rulings I made". Why: re-dispatching completed work is the costliest failure of this process.
2. **Session-3 agents cannot be resumed.** Any fix round for 8b goes to a fresh `implementer` carrying the brief, the addenda, the report and the findings verbatim (R22 path).
3. **Never invent facts.** Every `[DATO A CONFIRMAR: …]` that renders goes through `<Txt>` as `<mark class="todo">`. Board remarks stay placeholders. Trust stays hidden until the owner confirms something in it (R38, rule (o)). Madrid's photo location is "unidentified" on Commons, so never name a landmark for it.
4. **Red-orange `#e85830`** appears only on:
   - the primary CTA (the header, the pass CTA, the brief submit, and at most one `#brief` primary-label link per hall section, per R18);
   - the NOW row;
   - a changed pass segment.

   Rule (b): the hex appears once in CSS and 0 times in HTML. Photos add no alert colour.
5. **Contrast (R13):**
   - Text on an alert fill is `var(--slate)`.
   - Red-orange as small text appears only on slate.
   - Secondary text is `var(--muted)`.
   - Raw `--steel` is used only on paper.
   - The board is now the only slate object on the page (R46, spec line 29: "The board is the one dark object on it").
6. **First viewport (spec, binding over the plan):**
   - At 1280/1440/1600×900, the rows end ≤ 780 and the pass bottom is ≤ 900, with ≥ 8px to spare (R42; today the tightest is 889 at 1600).
   - Task 9 must not push anything that sits in the 1440 first viewport out of it at 1280–1600.
7. **DOM contracts:**
   - **The board:** `<table id="board">`; rows are `<tr data-board-row data-status data-destination="{option}">` (rule f); controls are `<a href="#brief" data-choose aria-label="{choose} {destination}">`.
   - **The pass:** `#pass [data-pass-segment]` in the order who, where, when, count (R24). WHERE is `[data-pass-value]` in an `aria-live="polite"` region.
   - **The brief form:** every `#brief` field keeps its `id`, `name`, `type`, `required`, `autocomplete` and `aria-describedby` byte-identical. `#brief-name` then `#brief-email` stay the first required fields, because the hero script focuses the first empty one and a check-layout pin asserts it.
   - Nothing outside the hero uses `id="pass"` or `data-pass-*`.
8. **Hall primitives:**
   - Follow `task-5-report.md`'s "Shared primitives".
   - Never put `.hall-body` on a list whose items sit in a grid.
   - The h2 is at least 1.25× every h3, `.line`, `.display` and gate name.
   - No edits to `global.css` or `tokens.css` except in Task 9 (its brief allows global.css where a breakpoint fix lands).
9. **Spacing glue:** Astro drops whitespace at line breaks next to `a`, `mark`, `strong`, `span`, `em` and `label`, and around "·". Keep `{' '}` (credit lines included), or check-dist fails.
10. **The noindex gate:** `ALLOW_INDEXING=true` must keep failing while placeholders remain. The old cutt.events site is hacked, so this site must not be indexed early.
11. **Photos:**
    - Free-licence real places only, each with a manifest entry and a visible credit.
    - Captions name the place only; nothing implies a CUTT event (rule k).
    - Use `<Image>`/`<Picture>` from `src/`, never `public/`.
12. **Never copy the direction contract text** into source, comments, `data-*` attributes or HTML.
13. **Shared-checkout hygiene:**
    - Every build and check runs under `flock .superpowers/sdd/2026-11-07-departures-board-landing/build.lock`.
    - If the Bash hook refuses a compound command, write it to a script in `$CLAUDE_JOB_DIR/tmp` and run `flock <lock> bash <script>`. The worktree-isolation hook also refuses `cd … && git …` and multi-command git lines, so run git commands plain, one per call.
    - Preview ports are 4402–4406, one per agent. The owner watches `astro dev` on **:4231**: never stop it, never `pkill`, never `astro preview stop`.
14. **Captures** come from a built `dist/` (`python3 -m http.server <port> -d dist`), never the dev server. Use `node .superpowers/…/shot.mjs <url> <out|-> --w 390 --h 844 [--full] [--reduced-motion] [--no-js] [--eval "<js>"]`.
15. **The impeccable agents** (`impeccable-finish-reviewer`, `impeccable-documenter`) live in the worktree's `.claude/agents/`. They did not load in session 3. Start the CLI from inside the worktree. If they are still missing from the agent list, rule on dispatching `general-purpose` with the agent file's body as its instructions.

## CONSTRAINTS

- **Stack:** Astro `~7.3.8` (Node 22). No JS framework and no new runtime dependencies. The only script is the bundled row → pass `<script>`. Verification tooling lives in `scripts/`; scratch goes in `$CLAUDE_JOB_DIR/tmp`.
- **Copy:** no changes beyond the plan and the rulings. EN and ES stay in parity, and ES uses "tú".
- **Git:**
  - Work only in this worktree; never touch `~/projects/lp`.
  - Never merge, push or `git stash`. Stage by name.
  - Commits end with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- **Process (owner's CLAUDE.md):**
  - Implementers run as `implementer` and reviews as `spec-reviewer`, with no model override. At most 4 subagents at once.
  - Every reviewer-found defect becomes a check-dist or check-layout pin in the same fix round, shown RED then GREEN.
  - Implementer tasks stay at about 60 tool calls or fewer.
  - Do not pause between tasks. If the context guard fires, hand off at the next task boundary.
- **Owner items still open** (do not block on them):
  - local tips, a vector logo, reply time and responder (P-03, P-04);
  - approval of R20 (menu below 72rem), R30 (below 360px the bar CTA lives in the menu), R46 (light Footer) and R42 (NOW-row photo 72px tall, not 160–240);
  - the Resources download, which is placeholder text, not a link;
  - real CUTT photography to replace the stock later.

## HOW TO VERIFY

- **After every task:** `npm run build && npm run check:dist` prints `check:dist OK (2 page(s), draft build)`, and `npm run check:layout` prints `check:layout OK (<n> captures)` (18 today).
- **Each new pin** is shown RED (on current code or a scratch mutation), then GREEN, and recorded in the task report.
- **Task 8c:** every Destinations photo has alt text from i18n, a place-only caption and a visible credit. Rule (k) stays green.
- **Task 9:** `.impeccable/review/{desktop,mobile,desktop-es,mobile-es}.png` at 1440×900 and 390×844, from a built `dist/`. Spanish strings neither clip nor overlap. Every "→ Task 9" minor is fixed or ruled on in the ledger.
- **Task 10:**
  - `.claude/skills/impeccable/scripts/impeccable detect --json dist/`: fix every mechanical finding.
  - The finish-reviewer disposition is in the ledger.
  - `DESIGN.md` and `.impeccable/design.json` exist.
- **Launch build:** `ALLOW_INDEXING=true npm run build && ALLOW_INDEXING=true npm run check:dist` **fails, listing only `[DATO A CONFIRMAR` counts**. That is the correct state.

Start a new Claude Code session inside the worktree (`cd ~/projects/.claude/worktrees/lp-design && claude`) and paste this brief, so the project's impeccable hook and agents load.
