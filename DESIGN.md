# DESIGN.md

> Direction chosen by Arjuanto on 2026-11-30: "bolder and more confident". Written up by Claude; correct any line that is off.

## Identity

Portfolio of Arjuanto, a full-stack developer (Laravel, React) who also runs the servers his apps live on.
Audience: recruiters and tech leads skimming for evidence. The site should feel confident and editorial, while every claim stays verifiable.

Dial: ENERGY 2 / RHYTHM 3 / MOTION 3

- ENERGY 2: a big, sure headline and two solid color blocks, but no decoration that does not carry content.
- RHYTHM 3: every section has its own composition: oversized hero type, case studies that alternate sides, a full-width green deployment block, a two-column about, a credential list, a dark contact block.
- MOTION 3 (raised from 2 on 2026-12-01 at Arjuanto's request): every motion points at something.
  - Hero, once on load: lines arrive in reading order. (A drawn underline under "running in production." was tried and removed on 2026-12-01.)
  - Evidence blocks (case studies, deployment items) rise in once as they scroll into view.
  - A clickable screenshot zooms slightly inside its frame and shows its link label ("Live site ↗"), so it reads as a link. With a mouse the label rides next to the pointer and stays inside the picture; on touch screens it sits fixed in the corner, always shown. As the pointer enters, one soft light sweep crosses it like glass (React Bits GlareHover, hover only, never looping).
  - The nav's current-section bar slides from link to link.
  - Section numbers (01 to 05) flip once like a departure board when their section scrolls into view (React Bits SplitFlapText, minimal style, in the heading font and the block's own colour).
  - The two hero buttons lean up to 6px toward a nearby mouse pointer (React Bits Magnet), so the main actions feel within reach. Mouse only, never touch.
  - Added on 2026-12-02 at Arjuanto's request (React Bits): a faint dot grid behind the hero whose dots near the pointer turn green (DotGrid); a thin green crosshair over the hero like a measuring tool, with the normal pointer kept (Crosshair); and small green sparks where you click (ClickSpark). A static paper grain (Noise) was tried and removed the same day.
  - Smooth, eased scrolling for mouse wheel, trackpad and in-page links (Lenis, added 2026-12-02). Touch keeps native scrolling; off under reduced motion.
  - Short color transitions on buttons. Nothing loops. All movement is off under `prefers-reduced-motion: reduce`; the nav bar still appears, just without moving.

## Palette

- Background `#f6f5f1` (warm paper), text `#141414`, body copy `#3e3e3a`: warm neutrals so long case studies read like print, not a dashboard.
- One accent: green `#1f6b45` (the status dot and focus ring use the brighter `#1f8a55`). Green echoes "service active (running)": the deploy side of the story.
  - Used as text: the headline phrase "running in production.", section numbers, links on hover.
  - Used once as a solid block: the Deployment section, because running servers is what sets this portfolio apart.
- Ink `#141414` as a block only for the closing Contact section, so the page ends on the ask. Inside it the accent lightens to `#3fbf7f` for contrast.
- Theme: light and dark (dark added 2026-12-02 at Arjuanto's request). It follows the system setting until the visitor uses the header toggle; the choice is saved and applied before first paint, so there's no flash.
  - Dark palette: background `#111210`, cards `#1a1b19`, text `#eceae3`, body copy `#c4c3bb`, accent text `#5ccf93`. Every text pair passes WCAG AA (lowest 5.7:1, muted text on cards).
  - The solid blocks stay solid in dark: Deployment becomes deep green `#17432e`, Contact a lifted `#1b1d1a`; both keep cream text.

## Typography

All three faces are self-hosted from Fontsource variable packages (OFL), not loaded from Google Fonts: the third-party stylesheet was blocking the first paint on slow phones.

- Space Grotesk (headings, logo, section numbers): technical shapes that still feel human, matching "developer who also teaches". The hero headline scales up to 104px to make the pitch the focal point.
- Inter (body): readability of dense case-study text at 15-20px.
- JetBrains Mono: only for names of real tools (stack tags, deployment tool labels), so code-like type marks literal technology, never decoration.

## Layout and components

- Case studies use a fixed Problem / My role / Outcome structure so every claim sits next to its context. Consecutive case studies swap sides on desktop.
- Header: sticky at every width, see-through like the Lenis site: a tinted layer over a progressive blur (four stacked backdrop blurs, 1 to 12px, each fading out higher), so the blur eases off smoothly into the page with no hard line. On phones the five-segment reading progress runs along the top edge of the screen. On phones the theme switch sits in the menu panel ("Dark mode On/Off") so the header row has room for the full section name; under 360px the marker uses short names (Deploy, Certs). The phone menu stays see-through when open (denser tint, full blur) and opens smoothly: the panel grows and fades in, then the items drop in one after another; it collapses the same way. Desktop shows the numbered links (01 to 05) and a Resume button. Phones get one compact row: logo, a page marker naming the section being read ("02 Deployment ⌄", like the running header of a printed report), and Resume. Tapping the marker opens the numbered contents as a panel (closes on a link, on the marker or on Escape). Under the header, five hairline segments, one per section, fill green as each section is read, so the reader always sees where they are and how much is left.
- Cards are used only for lists of same-kind items (side projects, credentials), where equal size is honest: no item is more important than another.
- Shadows: none. Borders and color blocks separate surfaces.

## Identity motif

Oversized green section numbers ("01" to "05") next to a small label, plus the Problem / My role / Outcome rows: the page is structured like a confident report.

## Content rules

Only claims Arjuanto can prove and explain in an interview. No statistics without a source, no testimonials, no em dashes in copy.

## Indonesian page (/id)

For business owners around Pangkalpinang, mostly on phones and arriving from a WhatsApp message. Same identity as the English page, with these differences:

- A solid green button always opens a WhatsApp chat, so the main action is recognisable at a glance. Everything else stays ink or outline.
- Prices are set as a printed price list, one row per package with the price on the right, not as three cards.
- The green block carries the four steps from first chat to handover, because knowing what happens next is what this reader needs before sending a message.
- On phones the screenshot comes before the text of each example, for visitors who skim.
- No stack tags: this reader doesn't choose by framework.
