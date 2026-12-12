# Match the Events background to Team

**Objective.** Give the area between the Events header and footer the Team backdrop. Include the near-black surface, amber top light, centered AWS watermark and cloud silhouette, outlined cloud, dots, sparks and edge triangles. The approved Events layout still governs the foreground.

**Design decision.** Make this a reversible two-file experiment. Adapt Team’s decorative rules in the existing Events stylesheet and reuse its image. Keeping the implementation local to Events avoids coupling two pages while the design is under review.

## Task 1 — Record the baseline

- **Dependencies:** None. The inspected baseline is commit `b586878`. Record the actual starting revision if implementing later and create a local topic branch from the intended Mani revision.
- **Inputs:** `src/pages/Team.jsx`, `public/styles/team.css`, `src/pages/Events.jsx` and `public/styles/events.css`.
- **Output:** Capture /team/ and /events/ in the same browser at 1086 × 1448 and 390 × 844, 100% zoom, with presentation records enabled. Capture Team both at the top and after scrolling.
- **Acceptance:** Record the search field, first featured card, first archive card and footer bounding boxes on Events. Use the rendered Team page and its computed styles as the background reference.

## Task 2 — Replace the decorative markup

- **Depends on task 1. Edit only** `src/pages/Events.jsx`.
- Keep the existing `.events-decoration` wrapper as the first child of `.events-page`, with `aria-hidden="true"`. Replace the two current clouds with six children in Team order. Assign the classes `.events-bg-cloud`, `.events-bg-dots-left`, `.events-bg-dots-right`, `.events-bg-sparks`, `.events-bg-triangle-right` and `.events-bg-triangle-left`.
- Copy the cloud and spark SVG view boxes and paths directly from Team. Set both SVGs to `focusable="false"`. Remove the old Events-only Cloud helper after replacing its two uses.
- **Acceptance:** Decoration contains zero interactive elements and occupies no space in document flow. Preserve every foreground component, including card surfaces, image crops, search, registration actions, headings and navigation.

## Task 3 — Match the background layers

- **Depends on task 2. Edit only** `public/styles/events.css`. Replace the existing decoration rules, including their obsolete media-query overrides. Preserve card-cover fallback gradients.
- **Surface:** Set the Events background token to `#07090d`. Use Team’s radial gradient at `50% -15%`, orange at 16% opacity fading to transparent at 55%. Retain the existing page wrapper’s flex sizing, relative positioning, isolation and clipping.
- **Silhouette:** Copy the six gradient definitions from `#aws-team-page::before` onto `.events-page::before`. Use fixed viewport centering, 600 × 350 px, opacity .07 and stack level −2.
- **Logo:** Copy Team’s root after-pseudo-element styling onto `.events-page::after`. Use the existing `../images/aws-watermark.svg.png` relative to the stylesheet, centered and contained, 250 × 130 px, opacity .65 and stack level −1. Both watermark elements require empty generated content and the Team centering transform.
- **Motifs:** Position the decoration wrapper absolutely at inset zero, stack level 0. Map Team’s cloud, two dot fields, sparks and triangles to the six classes from task 2. Copy their desktop positions, sizes, strokes, dot spacing, gradient angles and clip paths from team.css. For the sparks, resolve Team’s padding variable locally as `clamp(18px, 5vw, 64px)`. Percentage offsets use the Events content height.
- **Foreground:** Place the Events intro and schedule above the decorations at stack level 1 using relative positioning. Disable pointer events on the wrapper and both watermark layers. Keep the header and footer outside the isolated page wrapper.
- **Breakpoints:** At 1100 px and below, reduce the outline cloud to 170 px. At 780 px and below, hide the outline cloud, sparks and right dots, scale the centered silhouette to .55 and size the logo to 160 × 90 px. Retain Team’s left dots and triangles. The Events grid continues to use its own breakpoints.
- **Acceptance:** The two pages have matching base color, top light, watermark treatment and decorative motifs. The watermark stays centered while scrolling and behind opaque cards. Search controls, content and the shared shell remain readable and clickable.

## Task 4 — Verify and package for reversal

- **Depends on task 3.** Run `npm run check:content` and `npm test`. Capture the same views as task 1. At 1086 and 390 px, allow at most 1 CSS px drift in the recorded foreground boxes. Compare the exposed backdrop separately because Team and Events have different content heights.
- Inspect 1440, 1024, 781, 780 and 320 px as well. Check the decoration breakpoint, horizontal overflow, keyboard focus, search, topic filters and the footer transition. Test the production empty schedule as well as the six-card presentation. Check that the watermark loads from both the domain root and the configured /aws_griet/ base path.
- **Output:** Provide the Team reference, before/after Events screenshots, verification results and the implementation commit ID. Keep captures local. Make a single standalone commit containing just the two Events files.
- **Rollback:** Before merging, switch back to the starting branch to compare. After merging or pushing, run `git revert <background-commit>` on the branch containing the change and rerun the tests. Use the implementation commit ID from the handoff. This restores the previous Events backdrop while preserving the integrated pages.
