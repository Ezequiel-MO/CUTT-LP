**Resume the Departures Board landing build (session 5): finish fix round 1's wave 2 (pins + recapture), the finish verdict pass, then the whole-branch code review, the documenter and the final checks. Drive it subagent-driven from the existing ledger.**

## CONTEXT

Work happens in the git worktree `/home/olive/projects/.claude/worktrees/lp-design` on branch `design-direction` (a worktree of `~/projects/lp`, Astro; no remote, nothing merged). Code HEAD is `54036a1`, followed only by this handoff commit; the tree is clean. Session 4 hit the 200k-token context guard and handed off at a task boundary with no agent in flight.

**The recovery map is the SDD ledger** (git-ignored, on disk): `.superpowers/sdd/2026-11-07-departures-board-landing/progress.md`.
- Rulings R1–R71 (plus R30a, R31a). Every task's commits, fix rounds and deferred minors.
- It ends with **"NEXT SESSION (session 5), in order"**. Trust the ledger plus `git log` over anything else.

Same folder: `global-constraints.md` (every dispatch points at it), task briefs/addenda/reports, review packages, `quality-bar/` (the chosen world's card image), and **`finish/`**:
- `packet.md` — the finish-review input packet (request, answers, captures, contract, QUALITY BAR card, critique reference, detector findings).
- `fix-round-1.md` — the reviewer's 8 material fixes verbatim, with rulings R61–R67 and file ownership.
- `wave-rules.md` — the rules the wave-1 implementers followed.
- `fix1-{A,B,C,D}-report.md` — wave-1 reports. `detect-4f47ce1.json`, `critique-reference-challenger-boarding-1440.png`, `deferred-minors.txt`.

**Done, reviewed clean (do not redo):**
- Tasks 1–7 (earlier sessions).
- Task 8 (8b photos/manifest/rule (k)/NOW-row band; 8c Destinations photos/rule (p)) and Task 9 (9a check hardening; 9b responsive pass + captures): one batched opus spec review, fix round 1 (`25cc543..4f47ce1`), scoped re-review "all addressed". `scripts/shot.mjs` (R54) is now the repo's capture tool, with a guard that refuses a `--full` PNG while images are unloaded.

**Task 10, in progress:**
- Step 1 detector: run **once** at `4f47ce1` (5 findings per page, none mechanical, R59). That was the one counted run.
- Step 2 finish review: the impeccable agents still don't load in this CLI (project root resolves to `~/projects`), so it ran as `general-purpose`/opus reading its own definition file (R60). **Disposition: `fix`**, 8 material fixes. The owner was pinged.
- Finish fix round 1, **wave 1 committed, NOT reviewed, NOT pinned**: C `057f16d` (Proof gate-scale figures; brief controls themed), A `32bc70d` (board restacks below 66rem keeping remarks, NOW band 48–66rem, programme column mono, heading word-spacing), D `5bef58d` (Destinations rows; Catalonia title in the label column), B `54036a1` (Departed + crew tables, case titles split in i18n, FAQ Show/Hide marks, Why "Gate 01–04").
- Verified by the controller at `54036a1`: `check:dist OK (2 page(s), draft build)`; `check:layout` **10 problems, all** "proof grid: first cell … not hall column 2" (the assertion R69 retires). Nothing else red.
- **Stale:** `.impeccable/review/*.png` show `4f47ce1`, before wave 1.

## TARGET FILE(S)

- `.superpowers/sdd/2026-11-07-departures-board-landing/progress.md`: the ledger. Append; never rewrite.
- `.superpowers/…/finish/fix-round-1.md`: the 8 fixes + rulings (the verdict pass scores exactly these).
- `scripts/check-layout.mjs`: Chrome over CDP, 320–1600, both locales; 30 captures; the proof-grid pin (needs R69); the row → pass behaviour check must stay **last**.
- `scripts/check-dist.mjs`: rules (a)–(p).
- `scripts/shot.mjs`: guarded capture helper (`--w --h --full --reduced-motion --no-js --eval`; `--no-scroll` only demos the guard).
- `.impeccable/review/{desktop,desktop-es,mobile,mobile-es}.png`: R51 full-page captures (1440×900 / 390×844 viewports), committed despite the git-ignore (R53).
- Wave-1 components: `src/components/sections/{Hero,Proof,Brief,Destinations,Work,Team,Faq,Why}.astro`, `src/styles/global.css` (word-spacing), `src/i18n/{types,en,es}.ts`.
- `.claude/skills/impeccable/reference/degraded/finish-reviewer.md` (its Verdict Pass), `reference/new-work.md` §7 (disposition rules), `reference/document.md`, `.claude/agents/impeccable-documenter.md`.

## GOAL

Run the ledger's "NEXT SESSION (session 5)" list in order:
1. **Implementer E** (owns `scripts/check-layout.mjs`, `scripts/check-dist.mjs`, `.impeccable/review/*.png`): apply R69 so `check:layout` is green; add one pin per material fix (the list is in the ledger), each RED on a scratch-dist mutation that reverts the fix, then GREEN; recapture the four PNGs with `node scripts/shot.mjs … --full` and open each.
2. **Finish verdict pass:** the session-4 reviewer can't be resumed, so run the scoring fresh from `degraded/finish-reviewer.md`'s Verdict Pass (`general-purpose`, opus, R60). Give it `finish/packet.md`, `finish/fix-round-1.md`, the recaptures and the `4f47ce1..HEAD` diff; it scores each fix resolved / partial / unresolved. Partial or unresolved goes to **finish fix round 2, the last**. After that, put the table in front of the owner.
3. **Whole-branch `code-reviewer`** (R7): `review-package PLAN b758dc8 HEAD` (merge base with `main`), pointed at `finish/deferred-minors.txt` plus every later ledger "minor (deferred" / "parked" line; one fix wave plus one scoped re-review.
4. **Documenter** (`general-purpose`/sonnet, R60): a token-bearing `DESIGN.md` and `.impeccable/design.json`.
5. **Final checks**, then the final message listing every ruling.

## LOAD-BEARING DETAILS

1. **Resume from the ledger, never from memory.** A `complete` line means done; never re-dispatch it. Every new decision is a `Ruling:` line with its cost if wrong. The final message lists every ruling (R1–R71, R30a, R31a and later) under "Rulings I made". Why: re-dispatching completed work is the costliest failure here.
2. **Session-4 agents cannot be resumed.** Every fix goes to a fresh `implementer` carrying its findings file, the relevant reports and `finish/wave-rules.md` (R22 path).
3. **Do not run the detector again.** new-work.md §7: "Do not run a second detector." The `4f47ce1` run was the one.
4. **The verdict pass scores only the 8 listed fixes.** "Resolved" for those is the claim; never "no material issues remain". At most two finish fix rounds; then the owner decides between shipping and funding another round.
5. **R60 fallback:** dispatch `general-purpose` on the agent file's own model (finish reviewer opus, documenter sonnet). The subagent reads its own definition file; the controller never reads the agent bodies. Tag the opus override in the description (`[opus: finish review] …`). Disclose the substitution in one line at the finish.
6. **First viewport (spec, binding):** at 1280/1440/1600×900 the board rows end ≤ 780 and the pass bottom is ≤ 892 (today: max 875, rows 663–730). **R52 is retired (R62):** on phones the pass follows the restacked board (WHERE bottom ~1097 EN / 1055 ES at 390×844).
7. **Red-orange `#e85830`** appears only on the primary CTA (header, pass CTA, brief submit, at most one `#brief` primary-label link per hall section, R18), the NOW row and a changed pass segment. Rule (b): once in CSS, 0 in HTML. The brief checkbox's checked state is **ink** (R67).
8. **Contrast (R13):** text on an alert fill is `var(--slate)`; red-orange small text only on slate; secondary text is `var(--muted)`; raw `--steel` only on paper. The board is the only slate object (R46).
9. **DOM contracts:** `<table id="board">`, rows `tr[data-board-row][data-status][data-destination="{option}"]` (rule f), controls `a[href="#brief"][data-choose][aria-label]`; `#pass [data-pass-segment]` in the order who/where/when/count, WHERE `[data-pass-value]` in `aria-live="polite"`; every `#brief` field's `id`/`name`/`type`/`required`/`autocomplete`/`aria-describedby` byte-identical, with `#brief-name` then `#brief-email` first. Nothing outside the hero uses `id="pass"` or `data-pass-*`. The hero `<script>` is the only script.
10. **Named risk:** `display: grid` on table rows (the board below 66rem; the Work/Team tables below 40rem) may drop table semantics in some assistive tech. E notes it; the verdict pass and the code-reviewer judge it.
11. **Mono text pin:** at most 6 words per mono element (why the Proof labels stay in the text sans, R68, and the ES date became "18–19 de marzo de 2024", R71). Hall primitives per `task-5-report.md`; h2 ≥ 1.25× every h3, `.line`, `.display` and gate name (the Proof figures are not headings).
12. **Never invent facts.** Every `[DATO A CONFIRMAR: …]` renders via `<Txt>` as `<mark class="todo">`, as loud as now (the reviewer said keep them). Trust stays hidden (R38, rule o). Never name a landmark for Madrid. Photo captions name the place only (rule k).
13. **Spacing glue:** Astro drops whitespace at line breaks next to `a`, `mark`, `strong`, `span`, `em`, `label` and around "·". Keep `{' '}`, or check-dist fails.
14. **The noindex gate:** `ALLOW_INDEXING=true` must keep failing while placeholders remain. The old cutt.events is hacked; do not index early.
15. **Never copy the direction contract text** into source, comments, `data-*` or HTML.
16. **Shared-checkout hygiene:**
    - Every build and check runs under `flock .superpowers/sdd/2026-11-07-departures-board-landing/build.lock`.
    - If the Bash hook refuses a compound command, write it to a script in `$CLAUDE_JOB_DIR/tmp` and run `flock <lock> bash <script>`. Run git commands plain, one per call.
    - Implementer ports 4402–4404 and 4406; reviewers use 4405. The owner's `astro dev` on **:4231** is never stopped (no `pkill`, no `astro dev stop` / `astro preview stop`).
17. **Captures** come from a built `dist/` via `node scripts/shot.mjs` (not the old workspace copy). Open every capture once before sending it on; the finish reviewer returns `recapture` on invalid evidence.

## CONSTRAINTS

- **Stack:** Astro `~7.3.8` (Node 22). No JS framework, no new runtime dependencies. Verification tooling lives in `scripts/`; scratch goes in `$CLAUDE_JOB_DIR/tmp`.
- **Copy:** no changes beyond the plan and the rulings. EN/ES structurally identical; ES uses "tú".
- **Git:** this worktree only; never touch `~/projects/lp`. Never merge, push or `git stash`. Stage by name. Commits end with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- **Process (owner's CLAUDE.md):**
  - Implementers run as `implementer`, reviews as `spec-reviewer` / `code-reviewer`; at most 4 subagents at once.
  - Every reviewer-found defect becomes a check-dist or check-layout pin in the same fix round, shown RED then GREEN.
  - About 60 tool calls per implementer.
  - Don't pause between steps; hand off at the next boundary if the context guard fires.
- **Owner items still open (do not block on them):** local tips, a vector logo, reply time and responder (P-03, P-04), the Resources download, real CUTT photography. Rulings awaiting approval: R20 (menu below 72rem), R30 (bar CTA in the menu below 360px), R46 (light Footer), R42 (NOW photo 72px), R62 (phone pass below the restacked board), R63 (FAQ Show/Hide, "Gate NN"), R67 (ink checkbox).

## HOW TO VERIFY

- **After E:** `npm run build && npm run check:dist` → `check:dist OK (2 page(s), draft build)`; `npm run check:layout` → `check:layout OK (<n> captures, base …)` (≥ 30), with the row → pass check still last. Each new pin's RED and GREEN output is in E's report.
- **Captures:** the four `.impeccable/review/*.png` are full page from the document top, at 1440 and 390 wide; the Destinations photos and the desktop NOW band are visible; the commit is newer than `54036a1`.
- **Verdict pass:** each of the 8 fixes is scored resolved, partial or unresolved, and the disposition is ledgered.
- **Code review:** the verdict and fix wave are ledgered, and every deferred minor is triaged.
- **Documenter:** `DESIGN.md` and `.impeccable/design.json` exist and carry tokens (the six hexes from `global-constraints.md`).
- **Launch build:** `ALLOW_INDEXING=true npm run build && ALLOW_INDEXING=true npm run check:dist` **fails, listing only `[DATO A CONFIRMAR` counts**. That is the correct state.

Start a new Claude Code session from inside the worktree (`cd ~/projects/.claude/worktrees/lp-design && claude`) so the project's impeccable agents have a chance to load, and paste this brief.
