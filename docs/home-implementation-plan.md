# Home page and shared contact footer

Implement the [latest Home mockup](home-design-reference.png) in the existing server-rendered React, Express and plain JavaScript app. Reviewed baseline: local commit `88d3bc3`. Before editing, record the actual commit and capture Home and Events at the same desktop and phone widths used for final review. The image is a design reference only. Build real text, links and responsive components.

## Fixed requirements

- Six pages in this order: Home, About Us, Events, Resources, Team, Gallery. Home has one active navigation item. Contact is a footer on every page.
- Main order: hero with Learn / Build / Connect, About the club, two destination cards, shared footer. Use the existing site identity. Keep the normal browser cursor.
- Borrow the orange rule, outline cloud, dots, corner accents and card borders from Events. Keep Home focused on the club. Omit event listings, search, filters, statistics, membership CTAs and the campus photo.
- Instagram, Meetup and LinkedIn appear as icons only, in that order. Their destinations are pending. The Events and Resources destination cards link to the existing pages immediately.

## Implementation decisions

These are defaults for the implementing models. Use the reference for composition and the following contract for behavior.

| Element | Exact copy or content source | Destination or behavior |
|---|---|---|
| Brand | Existing site display name and orange GRIET | Home |
| Hero title | Build with AWS at GRIET. | One h1. Color only AWS orange. Desktop preferred lines: “Build with” / “AWS at” / “GRIET.” |
| Intro | A student community for cloud computing, hands-on projects and shared learning. | Read from the intro in src/content/pages/home.md |
| Hero button | Explore the club | #about-the-club on Home |
| Three hero rows | Learn / Workshops, Build / Cloud projects, Connect / Community | Informational list. Book, terminal and people line icons |
| About | About the club | h2 with people icon and thin orange rule |
| About paragraph | At GRIET, students explore cloud computing together through workshops, technical talks and hands-on projects. | Plain text |
| Team link | Meet the team → | /team/ |
| Workshop card | Events & workshops · Find a talk or hands-on lab. · Explore events → | /events/ |
| Resource card | Learning resources · Explore AWS guides and courses. · Browse resources → | /resources/ |
| Footer | Site display name, linked institution name, six navigation links, three social marks | Use site.institutionUrl and the shared routes list |

Use urls.href for internal paths and local assets. Same-document fragment links can use the fragment directly. Decorative arrows/icons are hidden from assistive technology. No additional slogans, captions or badges.

### Visual contract

- Desktop reference canvas is approximately 1122 × 1402. At that width, target header bottom near y62, hero bottom near y643, card row near y893–1139, footer top near y1189. Use ±24 px as a review tolerance at default text size. Use natural flow elsewhere. Choose a max content width of 1200 px, desktop gutters about 5%, mobile gutters 20 px.
- Reuse the shared font stack and palette in public/styles/tokens.css and presentation.css. Scope Home-specific variables to .home-page in public/styles/home.css. Suggested values: base #0B101D, panels #101625, primary ink #F5F6FA, muted ink #B8C2D0, orange via --color-orange. Section gap 40–56 px desktop and 24–32 px mobile. Card gap 20 px, 12 px radius, 1 px border.
- Hero: large left-aligned h1 around 76 px at reference width, 1.0–1.05 line height, shrinking to 42 px on phones. Place the quieter three-row list on the right. Decorative layer consists of a faint square grid, oversized outlined AWS text, one small dot field, upper-right cloud, restrained amber glow and clipped lower corners. Use static CSS and decorative SVG. Keep body text readable over every layer.
- Two equal-width cards on desktop, image or illustration on the left half of each card, text on the right. At widths below 900 px stack the cards. Below 768 px stack hero columns and footer columns; below 480 px stack card artwork above copy. Allow navigation to collapse before labels collide. Use one 44 px minimum target for each actionable card or hero CTA. Support 320 px screens, text zoom and reduced motion.

## Implementation tickets

Complete the tickets in order. Each ticket owns the named change. If two tickets touch the same file, start the later ticket from the earlier ticket’s result. Keep styling for Home, shared shell and Events in their respective scopes.

### 1. Establish the six-page shell and contact destination

**Files:** src/config/routes.js, src/server/app.js, src/components/shell/Document.jsx, src/pages/Resources.jsx, tests/site.test.js, src/pages/Contact.jsx and src/content/pages/contact.md. **Depends on:** baseline capture.

**Build:** Make routes.js the single six-page list. Remove the Events-only exclusion from both shell menus. Remove the standalone Contact component, import, registration and page record. Give SiteFooter the stable ID contact. Register explicit local redirects for both /contact and /contact/ to urls.href('/#contact') before the 404 handler. Return 308 for existing bookmarks. The page loader and sitemap already derive pages from routes.js. In Resources, keep the configured learning-resource fallback. When none exists use the institution link with an accurate label. Drop “Suggest a correction” while there is no working correction channel.

**Done when:** All six routes return 200 under both supported base paths. Both legacy paths redirect to the correct Home footer in one hop. Main, compact and footer menus each contain the six ordered destinations. Production sitemap has exactly six canonical page URLs. Update the seven-URL assertion in this ticket.

### 2. Build the shared footer

**Files:** SiteFooter in src/components/shell/Document.jsx, public/styles/base.css, public/styles/presentation.css and footer-only overrides in public/styles/events.css. Optionally isolate the three icon paths in src/components/ui/SocialIcons.jsx. **Depends on:** 1.

**Build:** Desktop left column displays the club and the linked full institution name. Right column contains the six links followed by a compact row of three recognizable monochrome social marks. Stack on phones. Use a thin orange top rule. Share one footer across all six routes and the existing 404 shell. Render icons as non-interactive accessible images with service names, outside the tab sequence, with no href, hover action or pointer cursor. When approved URLs arrive, the same marks can become labeled anchors. Do not generate handles or destinations. Remove stale campus credits from the common footer and retain any applicable Gallery photo attribution alongside its image.

**Done when:** Every page contains exactly one #contact, the three marks in order and a working institution link. Footer links wrap at 320 px. Check Events-specific CSS specificity and bump the Events stylesheet revision if those overrides change.

### 3. Replace Home content and wire its stylesheet

**Files:** src/pages/Home.jsx, src/content/pages/home.md, src/components/shell/Document.jsx, new public/styles/home.css. **Depends on:** 1–2.

**Build:** Render one .home-page wrapper inside the shell’s existing main. Use sections .home-hero and .home-introduction; assign id about-the-club to the latter. Use the exact text and targets above. Represent the three principles as a list. Keep their SVGs and decorative AWS lettering hidden from screen readers. Replace the old upcoming-event preview, learning list and campus-photo section. Remove Home’s old shader and word-highlight script tags from Document. Load home.css after shared styles on Home only, with a revisioned URL. Keep the existing title, canonical URL, description and social metadata.

**Done when:** Home works with JavaScript disabled, renders the same core introduction in production and preview, has exactly one h1, and sends no requests for the campus photo or old Home effects. “Explore the club” lands on the About section, and “Meet the team” opens Team.

### 4. Add the two destination cards and finish styling

**Files:** Home.jsx, home.css and new public/images/home-learning-resources.svg. **Depends on:** 3.

**Build:** Use a small HomeDestinationCard component local to Home.jsx for the two entries. One anchor per card with a descriptive accessible name and visible focus ring. Use existing public/images/events-bootcamp.jpg as the illustrative workshop crop; it represents the topic, not a confirmed event. Use a lightweight original line illustration of a cloud, document stack and open book for Resources. Treat both images as decorative within the named links. Set intrinsic image dimensions, reserve space and crop with object-fit. Style hero, introduction and cards using the visual contract. Reuse established icon shapes where available. Keep CSS selectors rooted in Home classes. Do not load team.css or events.css on Home.

**Done when:** The supplied mockup and browser capture show the same section order, hero hierarchy, card arrangement and footer. Both entire cards open their correct local route with mouse or keyboard. Photos never stretch. Text can wrap at 200% zoom without clipping.

### 5. Clean up retired Home dependencies and verify

**Files:** tests/site.test.js, src/server/app.js, package.json, package-lock.json, README.md, docs/operations.md. Inspect src/client/hero-shader.jsx, public/assets/moments, public/styles/presentation.css and src/components/content/entries.jsx for Home-only dead code. **Depends on:** 1–4.

**Build:** Trace references before deleting unused effects or helpers. Retire the unused shader build command, endpoint, dependency and Home-only CSP exception together if their only consumer was the old Home. Preserve Events’ same-origin search form policy. Update old tests expecting the shader asset or Home script exception to assert the new behavior. Keep shared styles, font assets, existing event content and photos used by other routes. Update documentation for six pages, the footer contact destination and social icons pending URLs.

**Acceptance matrix:**

1. Run npm run check:content and npm test. Exercise the site at / and with BASE_PATH=/aws_griet. Test production and presentation content modes. All stylesheet, font and image requests used by Home return 200.
2. Test all header, footer, hero, team and card links. Verify the redirect Location explicitly for both legacy contact paths. Check the 404 footer. Search the rendered markup for empty anchors, hidden duplicate focus targets, and links still pointing to the retired page.
3. Capture Home at 1440, 1122, 1024, 768, 390 and 320 px after fonts settle. Check focus, reduced motion, default cursor and no horizontal scrolling. Compare Home to the supplied reference at 1122 px. Compare Events, Team and About to pre-change captures outside the intended shared header/footer changes.
4. Hand back desktop and phone screenshots, passing test results, any remaining visual deviations and a local review commit. Publishing is a separate decision.
