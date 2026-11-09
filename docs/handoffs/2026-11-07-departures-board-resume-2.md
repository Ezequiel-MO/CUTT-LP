**Resume the Departures Board landing build (session 3): close Task 4's fix round, run Tasks 6a ∥ 7, the batched Task 6/7 review, Tasks 8–9 and the Task 10 finish, subagent-driven from the existing ledger.**

## CONTEXT

Work happens in the git worktree `/home/olive/projects/.claude/worktrees/lp-design` on branch `design-direction` (a worktree of `~/projects/lp`; Astro; no remote; nothing merged). HEAD is `914c5ff`, tree clean. Session 2 hit the 200k-token context guard and handed off at a task boundary with no agent in flight.

**The recovery map is the SDD ledger**, git-ignored but on disk: `.superpowers/sdd/2026-11-07-departures-board-landing/progress.md`. It holds the pre-flight scan, rulings R1–R36 (plus R30a, R31a), every task's commits and fix rounds, the deferred minors, and a **"NEXT SESSION (session 3), in order"** list at the end. Trust it plus `git log` over anything else. The same folder holds `global-constraints.md` (every dispatch points at it), `task-1..10-brief.md`, `task-4-addenda.md` and `task-6-addenda.md` (rulings that override those briefs), the task reports, review packages and `shot.mjs` (a CDP capture helper).

**Done, reviewed clean (verified by an opus `spec-reviewer` and scoped re-reviews that measured in Chrome):**
- Tasks 1–3 (`5052b92..eebe35c`, fix rounds 1–2): tokens, self-hosted fonts, the slate top bar, the hero sample board. The header fits at 320–1600 with 16px gutters. Below 360px the bar CTA moves into the `<details>` menu (R30). `check:layout` now runs at 320/360/375/390/768/1024/1280/1440/1600 on both locales.
- Task 5 (`6c4a15d..9ef767f`, fix rounds 1, 1b, 2): Proof, Audience, Services, Destinations and Why on the shared hall primitives in `global.css`. The primitive contract Tasks 6/7 copy is the **"Shared primitives" section at the top of `task-5-report.md`** (corrected after the last re-review; trust it).

**Built and reviewed, fix round 1 open: Task 4** (4a `854213f` static pass, 4b `67777a1` script + motion; R29 split it).
- The reviewer's by-hand checks pass: choosing a row writes WHERE and holds red-orange; the CTA selects the destination and focuses the first empty field; no-JS falls back; ES lengths fit; keyboard works; the pass is inside 900px at 1280–1600.
- **Open Important I1:** `Hero.astro:87` forces `scrollIntoView({behavior:'smooth'})`, so the page slides ~6100px under `prefers-reduced-motion: reduce`.
- **Open Important I2:** the check-layout behaviour check (`check-layout.mjs:~300-346`) stays green if `event.preventDefault()` (`Hero.astro:68`) or the first-empty-field logic (`Hero.astro:90`) is reverted.
- Five minors are marked "bundle" in the ledger (rule (h)'s slice, a stale `chosen`, the behaviour check's reload, the barcode position, the vestigial hero column); the exact fixes and pins are written there.

**Built, not reviewed: Task 6b** `914c5ff` (Team, Resources, FAQ, Footer). Its review is batched with 6a + 7 (R35). Report: `task-6b-report.md`.

**Not started:** Task 6a (Process, Work, Trust), 7, 8, 9, 10.

Verified at handoff by the controller on `914c5ff`: `check:dist OK (2 page(s), draft build)` and `check:layout OK (18 captures)`.

## TARGET FILE(S)

- `docs/superpowers/plans/2026-11-07-departures-board-landing.md`: the 10-task plan, as amended by the ledger rulings.
- `.superpowers/sdd/2026-11-07-departures-board-landing/progress.md`: the ledger. Append to it; never rewrite it.
- `.superpowers/sdd/…/global-constraints.md`: binding constraints, git rules, screenshot helper, dev-server rule.
- `.superpowers/sdd/…/task-4-addenda.md`: R24–R29. Segment order WHO, WHERE, WHEN, HOW MANY; the `pass` type and its EN/ES copy; the pass CTA renders `hero.primary`; 4a/4b acceptance.
- `.superpowers/sdd/…/task-6-addenda.md`: R35. Split 6a/6b, the Task 5 worked example, 6a specifics: Process on `.hall-head`, a Work "Departed" board, and a check-layout pin for the Trust gap.
- `.impeccable/surfaces/src-components-landing-astro.md` (the spec and the authority for rulings), `PRODUCT.md`, and `.impeccable/mocks/decision/challenger-boarding.html` (the first-viewport layout).
- `scripts/check-dist.mjs`: rules (a)–(i), (l), (m) for the locale summary, and (n) for hall cells not starting lowercase. Free letters: (j) is Task 7's, (k) is Task 8's.
- `scripts/check-layout.mjs`: Chrome over CDP, with checks pushed onto `checks`:
  - overflow, first viewport (rows ≤ 780, pass ≤ 900 at 1280–1600), bar/logo/gutters;
  - focus ring ≥ 3:1 and text contrast;
  - the hall checks: proof grid, heading scale ≥ 1.25×, mono text ≤ 6 words, `.hall-action` hover+focus ring, gate names;
  - the row → pass behaviour check, which is last and reloads the tab.
- `src/components/sections/Hero.astro`: the board, plus the single bundled `<script>`. `src/components/Pass.astro`: the pass.
- `src/styles/global.css` / `tokens.css`: tokens, `--muted`, board and hall primitives. Only Task 5 could edit them (R6); Tasks 6/7 may not.
- `src/i18n/{types,en,es}.ts`: typed copy (`board`, `pass`). 6a adds the Departed label (R5).

## GOAL

Continue the subagent-driven run in the ledger's "NEXT SESSION (session 3)" order:
1. Task 4 fix round 1: I1, I2 and the bundle minors, each with a pin shown RED then GREEN. Then a scoped re-review.
2. When Task 4 is complete: Task 6a ∥ Task 7.
3. One batched `spec-reviewer` pass over 6a + 6b + 7, plus its fix loop.
4. Task 8 (photos, via a `general-purpose` agent, which needs the web), then Task 9 (responsive; carry the "→ Task 9" deferred minors), then one batched review.
5. Task 10, per R7: detector → `impeccable-finish-reviewer` (≤ 2 fix rounds) → whole-branch `code-reviewer` over the deferred-minor list (one fix wave) → `impeccable-documenter`.

The run ends with the finish verdict recorded and a token-bearing `DESIGN.md` plus `.impeccable/design.json`. After every task, `npm run build && npm run check:dist && npm run check:layout` is green on a draft build.

## LOAD-BEARING DETAILS

1. **Resume from the ledger, never from memory.** A task with a `complete` line is done: never re-dispatch it. Every new decision is a `Ruling:` line with its cost if wrong. The final message lists every ruling (R1–R36, R30a, R31a and later) under "Rulings I made". Why: re-dispatching completed work is the costliest failure of this process.
2. **Session-2 agents cannot be resumed.** Task 4's fix round 1 goes to a fresh `implementer` carrying `task-4-brief.md`, `task-4-addenda.md`, `task-4-report.md` and the findings verbatim from the ledger (R22). It still counts as round 1/5.
3. **Never invent facts.** Every `[DATO A CONFIRMAR: …]` renders through `<Txt>` as `<mark class="todo">` (rule c). Board remarks stay placeholders until the owner supplies local tips.
4. **Red-orange `#e85830`** appears only on:
   - the primary CTA, including a `#brief` link with the primary-action label, at most one per hall section (R18);
   - the NOW row;
   - a changed pass segment (`.is-changed`).

   Rule (b): the hex appears once in CSS and 0 times in HTML; everything else uses `var(--alert)`.
5. **Contrast (R13, measured):**
   - Text on an alert fill is `var(--slate)`, never white.
   - Red-orange as small text appears only on slate.
   - Secondary text is `var(--muted)`; slate grounds set `--muted: var(--steel-light)`.
   - Raw `--steel` passes only on paper.

   check-layout enforces this in the browser.
6. **DOM contracts:**
   - The board: `<table id="board">`, rows `<tr data-board-row data-status data-destination="{option}">`, and controls `<a href="#brief" data-choose aria-label="{choose} {destination}">`. Each row's `data-destination` equals a `#brief-destination` option (rule f).
   - The pass: `#pass [data-pass-segment="who|where|when|count"]` in that DOM order (R24). The WHERE value is `[data-pass-value]` inside `aria-live="polite"` (R9). The CTA renders `hero.primary`.
   - Rule (h) still scans to the end of the HTML. Fix its slice in Task 4's round before Task 7 builds "the brief as the full boarding pass", or any later `data-pass-segment` will trip it.
7. **Keep every `#brief` field's** `id`, `name`, `required`, `autocomplete` and `aria-describedby` exactly as they are (Task 7). The script sets `#brief-destination`; the form will post later (P-26).
8. **Hall primitives (Tasks 6/7):**
   - Follow `task-5-report.md`'s "Shared primitives" section.
   - Never put `.hall-body` on a list whose items sit in a grid: it staggers the row.
   - The section h2 is step-3 below 56rem and step-2 from 56rem, at least 1.25× every h3, `.line`, `.display` and gate name.
   - No edits to `global.css` or `tokens.css` (R6); build anything missing as scoped styles and report it.
9. **Spacing glue is fragile:** Astro drops whitespace at line breaks next to `a`, `mark`, `strong`, `span`, `em` and `label`, and around "·". Keep `{' '}`, or check-dist fails.
10. **The noindex gate:** `ALLOW_INDEXING=true` must keep failing while placeholders remain. The old cutt.events site is hacked; this site must not be indexed early.
11. **Fonts are self-hosted via the Astro Fonts API**, never from Google's hosts (rule a) and never from the overused list.
12. **Photos (Task 8):**
    - Free-licence stock of real places only, each with a `src/assets/photos/manifest.json` entry.
    - No caption implies a CUTT event (rule k).
    - The NOW row is Barcelona (R15), so Task 8 needs a Barcelona photo for that row.
13. **Never copy the direction contract text** into source, comments, `data-*` attributes or HTML.
14. **Parallel phases (6a ∥ 7, R35):**
    - Every build/check runs under `flock .superpowers/sdd/2026-11-07-departures-board-landing/build.lock`.
    - Only 6a edits `check-layout.mjs`; only 7 edits `check-dist.mjs`.
    - Each agent stages its own files by name and retries if `.git/index.lock` exists.
    - Preview ports are 4401/4402/4403, one per agent. Never use :4231.
    - Never `pkill` and never run `astro preview stop`: a `pkill` killed an implementer's own shell in session 2.
    - The Bash hook may refuse a compound `flock … -c 'a && b'`. If it does, write the commands to a script in `$CLAUDE_JOB_DIR/tmp` and run `flock <lock> bash <script>`.
15. **Captures:**
    - Use `node .superpowers/sdd/2026-11-07-departures-board-landing/shot.mjs <url> <out|-> --w 390 --h 844 [--full] [--reduced-motion] [--no-js] [--eval "<js>"]`.
    - Review captures come from a built `dist/` (`astro preview`, or `python3 -m http.server <port> -d dist` when Astro refuses a second preview), never the dev server, which injects a toolbar.
    - The owner may be watching `astro dev` on **:4231**: never stop it.

## CONSTRAINTS

- **Stack:** Astro `~7.3.8` (Node 22). No JS framework and no new runtime dependencies. The only script is the bundled row → pass `<script>` in Hero.astro. Verification tooling lives in `scripts/`; scratch goes in `$CLAUDE_JOB_DIR/tmp`.
- **Copy:** no changes beyond the plan and the rulings (the `pass` fields; 6a's Departed label, EN "Departed" / ES "Despegado"). EN and ES stay in parity; ES uses "tú".
- **Git:**
  - Work only in this worktree; never touch `~/projects/lp`.
  - Never merge, push or `git stash`. Stage by name.
  - Commits end with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- **Process (owner's CLAUDE.md):**
  - Implementers run as `implementer` and reviews as `spec-reviewer`, dispatched without a model override. At most 4 subagents at once.
  - Every reviewer-found defect becomes a check-dist or check-layout pin in the same fix round.
  - Implementer tasks stay at about 60 tool calls or fewer.
  - Do not pause between tasks. If the context guard fires again, hand off at the next task boundary.
- **Owner items still open** (do not block on them):
  - local tips, a vector logo, reply time and responder (P-03, P-04);
  - approval of R20 (menu below 72rem) and R30 (below 360px the bar CTA lives in the menu);
  - the Resources download, which is placeholder text in the copy, not a link.

## HOW TO VERIFY

- **After every task:** `npm run build && npm run check:dist` prints `check:dist OK (2 page(s), draft build)`, and `npm run check:layout` prints `check:layout OK (<n> captures)` (18 today: 2 pages × 9 widths).
- **Each new pin:** shown RED first (on current code, or on a scratch mutation), then GREEN, and recorded in the task report.
- **Task 4 round:** with reduced motion emulated, clicking the pass CTA puts `#brief`'s top at its scroll-margin (72px) immediately. Reverting `preventDefault` or the first-empty-field logic turns check:layout red.
- **Task 9:** `.impeccable/review/{desktop,mobile,desktop-es,mobile-es}.png` at 1440 × 900 and 390 × 844, from a built `dist/`; Spanish strings neither clip nor overlap.
- **Task 10:**
  - `.claude/skills/impeccable/scripts/impeccable detect --json dist/`: mechanical findings fixed.
  - The finish-reviewer disposition is in the ledger.
  - `DESIGN.md` and `.impeccable/design.json` exist.
- **Launch build:** `ALLOW_INDEXING=true npm run build && ALLOW_INDEXING=true npm run check:dist` **fails, listing only `[DATO A CONFIRMAR` counts**. That is the correct state.

Start a new Claude Code session inside the worktree (`cd ~/projects/.claude/worktrees/lp-design && claude`) and paste this brief, so the project's impeccable hook and agents load.
