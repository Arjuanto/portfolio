# DESIGN.md

> DRAFT written by Claude from the existing design on 2026-11-30. Arjuanto to confirm or correct each line.

## Identity

Portfolio of Arjuanto, a full-stack developer (Laravel, React) who also runs the servers his apps live on.
Audience: recruiters and tech leads skimming for evidence. The site should read like a well-kept case-study document: calm, specific, easy to verify.

Dial: ENERGY 1 / RHYTHM 2 / MOTION 1

- ENERGY 1: the evidence (projects, server work, credentials) is the point; the design stays out of its way.
- RHYTHM 2: sections share one grid but change composition (case-study split, boxed deployment panel, two-column about, credential list).
- MOTION 1: hover and press states only. No load or scroll animation.

## Palette

- Background `#f6f5f1` (warm paper), text `#141414`, body copy `#3e3e3a`: warm neutrals so long case studies read like print, not a dashboard.
- One accent: green `#1f8a55` (dot, logo underscore) and its darker text shade `#1f6b45` (section labels, links on hover, email). Green echoes "service active (running)": the deploy side of the story.
- Theme: light only. Reason: long-form reading of case studies and recruiters printing or screenshotting pages. A dark toggle is not planned unless this reason stops holding.

## Typography

- Space Grotesk (headings, logo): technical shapes that still feel human, matching "developer who also teaches".
- Inter (body): chosen for readability of dense case-study text at 15–20px.
- JetBrains Mono: only for names of real tools (stack tags, deployment tool labels), so code-like type marks literal technology, never decoration.

## Layout and components

- Case studies use a fixed Problem / My role / Outcome structure so every claim sits next to its context.
- Cards are used only for lists of same-kind items (side projects, credentials), where equal size is honest: no item is more important than another.
- Shadows: none at rest. Borders separate surfaces.

## Identity motif

Numbered section labels in the accent green ("01 / Selected work" ... "04 / Certifications") plus the Problem / My role / Outcome rows: the page is structured like a report.

## Content rules

Only claims Arjuanto can prove and explain in an interview. No statistics without a source, no testimonials, no em dashes in copy.
