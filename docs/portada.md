# Home page (portada) and how to go back

On 2026-11-19 the new home became `/`: light layout, event photo carousel, split-flap "departures" board of projects.
The test pages `/alt/` and `/classic/` (a text board test and a copy of the previous home) were removed from the project;
the previous home (castells photo hero) is kept only in git.

## Where things are

| URL | File | State |
|---|---|---|
| `/` | `src/pages/index.astro` | the home. Indexable on a launch build (`LAUNCH=true`), listed in the sitemap |

The home uses `Landing.astro`, `HeroCarousel.astro`, `DeparturesBoard.astro`, `src/data/departures.ts` (projects), `src/data/hero-photos.ts`
(photos) and `src/lib/departures-layout.ts` / `split-flap.ts`.

### The departures board (performance)
`DeparturesBoard.astro` keeps the 3D flip but keeps the main thread light: a queue flips at most 8 tiles at the same time, in reading order,
each flip being two half-turns on `transform` only (Web Animations API, 50 ms each). It starts when the board is in view and the browser is idle,
pauses (no new flips, no page change) while out of view, and with `prefers-reduced-motion` it shows the complete board with no animation and no button.
The "NOW OPERATING" pulse uses `opacity` only. Tuning knobs: `MAX_ACTIVE`, `HALF`, `START_GAP` at the top of the script.

## Go back to the previous home

Safe point: git tag `portada-clasica-2026-11` (the commit just before the change).
```
git checkout portada-clasica-2026-11 -- src/pages/index.astro
```
That brings back the old `index.astro` (it uses `Landing.astro`, which is still there; check that the old `HeroCastells.astro` is what it needs).

## Check after any change
- `npm run build` finishes without errors.
- Launch build: `npm run build:launch`, then `dist/sitemap-0.xml` lists the published pages and `dist/robots.txt` allows crawling.
