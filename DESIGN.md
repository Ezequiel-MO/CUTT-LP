---
name: CUTT/events landing (Departures Board)
description: A backlit departures board in a bright hall. The visitor picks a destination row, it lands on a paper boarding pass, and the pass leads into the brief.
colors:
  hall-ground: "#e9ebe8"
  paper-surface: "#ffffff"
  logo-ink: "#20281c"
  board-slate: "#1a1f1d"
  steel: "#6b7178"
  steel-on-hall: "#5e6369"
  steel-on-slate: "#888e95"
  alert: "#e85830"
  marker-yellow: "#f2d572"
  marker-brown: "#7a5f00"
typography:
  display:
    fontFamily: "Archivo, Arial Narrow, sans-serif"
    fontSize: "clamp(2.25rem, 1.1rem + 2.4vw, 3.5rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 62"
  headline:
    fontFamily: "Archivo, Arial Narrow, sans-serif"
    fontSize: "clamp(2rem, 1.4rem + 2vw, 3rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 62"
  title:
    fontFamily: "Archivo, Arial Narrow, sans-serif"
    fontSize: "clamp(1.5rem, 1.2rem + 1vw, 2rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 62"
  gate:
    fontFamily: "Archivo, Arial Narrow, sans-serif"
    fontSize: "clamp(2.75rem, 1.6rem + 4vw, 4.5rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 62"
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  small:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.4
  label:
    fontFamily: "Red Hat Mono, ui-monospace, monospace"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "0.08em"
  data:
    fontFamily: "Red Hat Mono, ui-monospace, monospace"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
    fontFeature: "'tnum', 'zero'"
rounded:
  square: "0"
  hairline: "2px"
spacing:
  space-1: "4px"
  space-2: "8px"
  space-3: "12px"
  space-4: "16px"
  space-5: "24px"
  space-6: "32px"
  space-7: "48px"
  space-8: "72px"
components:
  button-primary:
    backgroundColor: "{colors.alert}"
    textColor: "{colors.board-slate}"
    typography: "{typography.label}"
    rounded: "{rounded.hairline}"
    padding: "12px 16px"
  button-primary-pass:
    backgroundColor: "{colors.alert}"
    textColor: "{colors.board-slate}"
    rounded: "{rounded.square}"
    height: "52px"
  link-action:
    backgroundColor: "transparent"
    textColor: "{colors.logo-ink}"
    rounded: "{rounded.hairline}"
    padding: "12px 16px"
  link-action-hover:
    backgroundColor: "{colors.logo-ink}"
    textColor: "{colors.hall-ground}"
  board:
    backgroundColor: "{colors.board-slate}"
    textColor: "{colors.hall-ground}"
  board-row-now:
    backgroundColor: "{colors.board-slate}"
    textColor: "{colors.alert}"
  pass:
    backgroundColor: "{colors.paper-surface}"
    textColor: "{colors.logo-ink}"
    rounded: "{rounded.hairline}"
  pass-segment-changed:
    backgroundColor: "{colors.alert}"
    textColor: "{colors.board-slate}"
  field:
    backgroundColor: "{colors.paper-surface}"
    textColor: "{colors.logo-ink}"
    rounded: "{rounded.square}"
    height: "44px"
    padding: "8px 12px"
  placeholder-mark:
    backgroundColor: "{colors.marker-yellow}"
    textColor: "{colors.logo-ink}"
---

# Design System: CUTT/events landing (Departures Board)

## Overview

**Creative North Star: "The Backlit Board in a Bright Hall"**

A planner reads this page in a daylit office, between calls. So the page is light, and one thing on it glows: a dark departures board that holds the first screen. Everything below the board is a pale hall panel that speaks the board's grammar in daylight: fixed columns, hairline rules, uppercase mono labels, tabular figures and text-mark statuses. The one paper object is the boarding pass, which carries the page's action. Nothing is boxed, shadowed or rounded beyond a 2px edge.

The page is built to be read like transport signage, not like a brochure. Destinations are set in a tall, narrow grotesk at board scale. Everything that is data (times, dates, group sizes, codes) is mono with tabular figures. Prose stays in a plain text sans. Colour does almost nothing: five quiet neutrals carry the whole page, and a single red-orange appears only where something changes or something asks to be pressed.

The tone is honest and plain. Where the owner has not yet confirmed a fact, the page shows a yellow marker remark in place, and it stays visible. The system never dresses up a gap to look finished.

**Key Characteristics:**
- One dark object (the board) on an otherwise light page; the header sits on the same slate.
- One paper object (the pass), which returns in the brief form as the full pass.
- One red-orange, reserved for action and change.
- Hairlines and column grids instead of cards and shadows.
- Display lettering for destinations and figures, mono for labels and data, sans for sentences.
- Marked placeholders are part of the visual system, not an error state to hide.

## Colors

A cool, near-neutral palette with a green-black ink and one hot signal. Every neutral shares the same quiet green-grey cast taken from the logo.

### Primary
- **Departure Red-Orange** (`alert`): the logo's slash colour. It appears in exactly three roles: the primary action fill, the NOW BOARDING row on the board, and a pass segment that has just changed. It is never a section ground, a border, an icon or a hover tint.

### Neutral
- **Daylit Hall Grey** (`hall-ground`): the page ground and the text colour on slate.
- **Pass Paper White** (`paper-surface`): the pass, the process strip and form fields. Nothing else is white.
- **Logo Ink** (`logo-ink`): body text and hairline links on light grounds, the footer's top rule, form outlines, the focus ring and the checked mark.
- **Backlit Board Slate** (`board-slate`): the header and board ground, and the text on every red-orange fill.
- **Steel Grey** (`steel`): dashed perforation lines on the pass, form field outlines, the scrollbar. Small text in this value is allowed on paper only.
- **Hall Steel** (`steel-on-hall`): secondary text on the hall ground. A same-hue tint of steel darkened to reach AA.
- **Board Steel** (`steel-on-slate`): secondary text on slate. A same-hue tint of steel lightened to reach AA.

### Utility
- **Marker Yellow** (`marker-yellow`) with **Marker Brown** (`marker-brown`): the placeholder remark. A yellow fill with a dashed brown outline, ink text. It is neither the alert colour nor decoration, and it reads on slate and on light grounds alike.

### Named Rules
**The Change-And-Action Rule.** Red-orange marks change or asks for action, and nothing else. In a hall section a repeated primary action may take it once, never more than once per section. Any other link is ink or muted.

**The Slate-Text Rule.** Text on a red-orange fill is slate, never white. Red-orange as small text is allowed on slate only. It does not clear contrast on the hall ground (about 3.0:1).

**The Paired Muted Rule.** A ground sets `--muted` for its own secondary text: Hall Steel on hall and paper, Board Steel on slate. Do not borrow the tint of another ground.

**The Marked Gap Rule.** A fact that is not confirmed is shown as a yellow marker remark, in place, and never filled with plausible-looking content or hidden behind a clean layout. A block with nothing confirmed in it renders nothing at all, with no empty band or orphaned rule.

## Typography

**Display Font:** Archivo (variable width axis pinned to its condensed end, weights 700-800), with Arial Narrow as the fallback.
**Body Font:** Archivo (weights 400 and 600), with system-ui as the fallback.
**Label/Mono Font:** Red Hat Mono (weights 400 and 500), with the platform monospace as the fallback.

All three are self-hosted at build time. Nothing loads from a font CDN at runtime.

**Character:** A railway-signage voice. The display face is tall, narrow and heavy, set tight, so a destination reads like a gate. The mono is a plain, slightly warm one, used small and uppercase for column heads and statuses. The body sans stays out of the way.

### Hierarchy
- **Display** (800, 36-56px, 1.05): the H1 in the board's header row. It is the largest type on the first screen; the board's destinations are smaller than it on purpose, so five rows fit above the pass.
- **Headline** (800, 32-48px stacked; 24-32px in the quarter-width head column from 56rem, 1.05): section H2s. A section's H2 is at least 1.25x any other line in that section.
- **Title** (800, 24-32px, 1.05): board destinations, one per row. Row headings inside hall sections (H3) sit at 20px or below.
- **Gate** (800, 44-72px, 1): the Proof figures and the closing board lettering. Always a figure or a code, never a sentence.
- **Body** (400, 16px, 1.55, 70ch measure; FAQ answers 62ch): all sentences.
- **Small** (400, 13px, 1.4): remarks, notes, captions, credits and help text.
- **Label** (mono 500, 13px, +0.08em, uppercase): column heads, captions, pass segment labels, programme names, statuses, nav and phone in the top bar.
- **Data** (mono 400, tabular and slashed-zero figures): times, dates, group sizes, gate codes.

### Named Rules
**The Short-Mono Rule.** Mono carries short labels and figures only: no mono element holds more than six words. A full-sentence label goes in the text sans in the muted colour. Placeholder remarks are exempt, because they are the owner's own words.

**The Narrow-Face Rule.** Destinations, gates, headings and figures take the condensed display face. Never set a sentence in it.

**The Tabular Rule.** Any figure that sits in a column (times, dates, counts, codes) is mono with tabular figures, so columns align down the page.

## Layout

One column grid governs the page. The board is a table with fixed columns: time, destination, programme, group, remark, status. The hall sections below share a four-column grid with a shared 16px gap: the section heading sits in the first column and the content in the next three, from 56rem. Below 56rem everything stacks to one column. Proof figures fill all four columns and sit exactly on the column lines. A hairline-topped row is the unit of content; its last cell may span the remaining columns.

The content width is up to 78rem with a 16px gutter. Vertical rhythm comes from a 4px base scale (4 to 72px). Hall sections take 72px above and 48px below their content, and consecutive hall sections are divided by a single hairline.

The first viewport at 1280-1600px wide by 900px tall holds, top to bottom: the slate top bar, the H1, the board with about five rows (one in NOW BOARDING) and the top edge of the pass. This is pinned by a layout check.

Responsive behaviour:
- Below 66rem the board restacks each row into time, then destination over a second line of "programme, remark", then status. The group column drops. No row loses its remark.
- From 48rem to 66rem the NOW row shows a wide photo band under the destination. Below 48rem the band is hidden.
- The pass is a four-segment row plus the action from 64rem. Below that it is two segments per row with the action full width.
- The top bar shows the four anchors, language switch, phone and action from 72rem. Below that: logo, action and a menu button. Below 360px the action moves into the menu panel.
- Tables (Departed board, crew manifest) restack each row at 40rem, keeping their header row in the DOM, visually hidden.
- The brief form is a pass of segments: one column to 40rem, two to 64rem, then six tracks with segments spanning two or all of them.

### Named Rules
**The Column-Line Rule.** A cell in a hall section starts on a column line of the shared grid. A new layout that needs off-grid placement is a new row, not a new grid.

**The No-Orphan Rule.** Removing a block (Trust today) or a figure must leave no empty band, doubled hairline or gap.

## Elevation & Depth

The system is flat. There are no shadows, no blur and no gradients used for depth. Depth comes from three things: the dark board against the light hall, the white pass against the grey hall, and hairlines. A hairline is 1px in the current text colour at 22% strength, so it works on slate and on light grounds alike. A dashed 1px steel line marks the perforation between pass segments.

The only gradients are functional: the pass's code block (repeating ink bars, decorative and hidden from assistive technology), the form select's drawn arrow, and the menu button's three bars.

### Named Rules
**The Hairline-Not-Shadow Rule.** Separation is a hairline or a ground change. If a surface seems to need a shadow, it needs a rule.

## Shapes

Square. Corners are 0 on form fields, the primary submit and tables, and 2px on the pass, the board photo band, the top-bar action, the hall link button and the destination photos. Nothing is rounder than that. There are no pills, circles, or cards. The pass (and the process strip, which is the pass's four segments) is the single bordered paper object.

Photographs are real places, cropped with a 3:2 aspect, in rows and figures. Each carries a visible, linked credit line in muted small text, and a place-only caption; none implies a CUTT event.

## Components

### Primary action (red-orange)
- **Shape:** 2px corners in the top bar; square in the pass and the brief's submit.
- **Fill:** `alert`, text `board-slate`, in both forms.
- **Top bar form:** a mono label (500, 13px, uppercase, +0.08em; it shrinks to 12px and 11px on narrower bars), 12px by 16px padding.
- **Pass and brief form:** the text sans at 20px, weight 700 (resolves to the loaded 600), at least 52px tall, square.
- **Hover / Focus:** a 2px underline on hover; no colour change. Focus rings sit on a contrasting ground: hall-coloured on the top bar, slate inside the pass, ink on the brief.

### Board row
- **Structure:** hairline-topped table row; time in mono, destination as a link in the display face (an anchor to the brief with an accessible name such as "Choose Barcelona"), programme in mono uppercase, group in mono, remark in small sans, status in mono uppercase.
- **NOW row:** the whole row takes `alert` on slate, and its remark is hall-coloured so it stays readable. It carries the photo band.
- **States:** hovering a destination underlines it 2px. Rows settle in on first paint (see Motion).
- **Statuses** are text marks only: ON TIME, NOW BOARDING (alert), DEPARTED (muted, no strike-through in the Departed table).

### The boarding pass
- **Character:** a white strip on the dark board's bottom edge, with dashed steel perforations between segments.
- **Segments:** WHO, WHERE, WHEN, HOW MANY, each a mono label over a 600-weight value, then the primary action. The WHERE value is a polite live region, so a picked destination is announced.
- **Changed segment:** fills `alert` with slate text and holds. A paper flash fades over it once.
- **Foot:** a muted reply-time promise (with its marked placeholders) and a decorative code block from 48rem.

### Departed board and crew manifest
- **Style:** real tables with a caption and a mono column-head row; hairline rows, no boxes. Dates are tabular mono; DEPARTED is a muted text mark. The manifest is NAME, ROLE, LANGUAGES (blank where unknown).

### Hall row and link button
- **Row:** hairline top, 16px above and 24px below; an H3 at 20px or less in the first cell.
- **Link button (non-primary):** ink 1px outline, 2px corners, 12px by 16px padding, weight 700. Hover fills ink with hall-coloured text; the focus ring stays ink so it remains visible while hovered.

### Brief form (full pass)
- **Style:** the pass again, taller, in labelled segments. Field labels are mono uppercase in the muted colour; segment titles are mono at weight 500 in ink. Segments take the four pass labels in order, then the remaining fields.
- **Fields:** white, square, 1px steel outline, at least 44px tall; selects use a drawn ink arrow.
- **Focus:** 3px ink outline, 1px offset. **Checked:** consent box fills ink, never red-orange.
- **File input:** a square ink-hairline mono button; hover fills ink.
- **Submit:** the primary action, square, in the foot with a muted reply note.

### FAQ (information desk)
- **Style:** native disclosure rows with hairline tops. A summary is bold; its mark is a mono text word at the right (Show / Hide, Ver / Ocultar), muted, hidden from assistive technology. No plus or minus glyph.

### Top bar
- **Style:** slate, hairline bottom. White-on-dark logo, four mono-uppercase anchors, the language switch (current one in hall colour, the other muted), phone, and the primary action. Menu panel below 72rem is a slate sheet with a hairline between nav and tools.

### Placeholder remark
- **Style:** `marker-yellow` fill, ink text, 1px dashed `marker-brown` outline, 4px of side padding, cloned across line breaks. Rendered through a single shared component.

## Do's and Don'ts

### Do:
- **Do** keep `alert` to three jobs: the primary action, the NOW row, a changed pass segment.
- **Do** set text on an alert fill in `board-slate`.
- **Do** use hairlines and ground changes to separate content, and column lines to place it.
- **Do** put destinations, gates and figures in the condensed display face, labels and data in mono, sentences in the sans.
- **Do** write board and pass labels in both locales at equal quality, and check that Spanish lengths (for example "Reuniones y congresos") fit without clipping at 1440 and 390 wide.
- **Do** give every board row a keyboard-reachable control with an accessible name, and keep it a plain anchor to the brief so it works with no script.
- **Do** keep content visible with no animation running, and keep reduced-motion users' changed segment red-orange.
- **Do** keep a credit line beside every photograph and a place-only caption.

### Don't:
- **Don't** add shadows, blurs, rounded corners beyond 2px, pills or cards. The pass is the one paper object.
- **Don't** use the alert colour as a section ground, border, icon, divider or hover tint.
- **Don't** put white text on a red-orange fill, or red-orange small text on the hall ground.
- **Don't** set sentences in mono, or sentences in the display face.
- **Don't** fill an unconfirmed fact with plausible content: no invented totals, logos, ratings, testimonials or local tips.
- **Don't** hide a placeholder or round it off; a mark that was visible in a draft stays visible until the owner supplies the fact.
- **Don't** use stock photography with a caption that implies a CUTT event.
- **Don't** animate anything but `transform` and `opacity`, and never `transition: all`.
- **Don't** copy the page's skeleton from the category (photo hero, service-card grid, logo wall).

## Motion

Motion lives with the board and the pass; nothing else moves.
- **Rows settle in:** each board row fades and rises 8px into place over 360ms (`cubic-bezier(0.22, 1, 0.36, 1)`), staggered 70ms per row, on first paint.
- **The pass flash:** the changed segment gets a paper-coloured overlay that fades out over 450ms (`ease-out`) while the segment itself holds red-orange.
- **Hover:** underline thickening only.
- **Reduced motion:** a global rule cancels all animation, transitions and smooth scrolling. The changed segment still holds red-orange, with no flash.
