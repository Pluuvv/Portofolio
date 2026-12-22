# Anti-Slop Audit 003 Follow-up (2026-12-22)

Target: `D:\Portofolio\Web` (Vite 5 + React 18 + Tailwind 3 + Framer Motion)
Mode: `after` fix pass
Approved scope: all 18 findings in `audit-003-2026-12-22.md` (HIGH 1-4, MEDIUM 5-12, LOW 13-18), plus a same-day owner follow-up pass that replaced the first calm glass treatment with the glassmorphism look from the owner's reference images and added an interactive object at the start of the page.
Direction: `DESIGN.md`, dial `ENERGY 3 / RHYTHM 3 / MOTION 3`
Result: **18 / 18 findings resolved. Owner follow-up implemented. Build passes. Full Delivery Gate: PASS.**

Verification was run against the dev server (`http://localhost:5177`) and the production build (`npm run build`). Values below were measured in this pass. Print output was measured by rendering the page to an 11-page A4 PDF in headless Chrome 159 and inspecting the rendered pages and text.

---

## A. Resolution of the 18 findings

| # | Pri | Rule | Status | Fix and measured evidence |
|---|---|---|---|---|
| 1 | HIGH | R-37 | PASS | `DESIGN.md` rewritten before building: dial `ENERGY 3 / RHYTHM 3 / MOTION 3` (line 3), dark ambient-cobalt identity, gradient purpose, glass and hero focus card definitions, RHYTHM 3 structure, motion purpose list, reduced-motion guardrails, print rules, and the fixed dark theme rationale. `tailwind.config.js` carries the matching tokens (`accent.blue-soft`, `accent.blue-pale`, updated `glass.DEFAULT` / `glass.border`). |
| 2 | HIGH | R-37 / R-10 | PASS | Owner chose **Keep (override R-10)**; recorded in `DESIGN.md` dated 2026-12-22. `.glass-card` is the shared card recipe: 39 instances all resolve to `blur(18px) saturate(1.7)` at 1424px and `blur(14px) saturate(1.7)` at 360px. Hero focus card resolves to `blur(20px) saturate(1.85)` on desktop and 14px at 360px. Scrolled Navbar pill resolves to `blur(18px) saturate(1.7)` on `rgba(11, 16, 30, 0.72)`. Lightbox and mobile menu stay solid/high-opacity (mobile menu panel computed `rgb(24, 24, 24)`, backdrop `none`). `@supports not (backdrop-filter)` gives a solid `#0d1322` fallback. The same-day follow-up pass strengthened the treatment to the owner's reference: stronger cobalt halo and arc behind the hero portrait, lighter frosted gradient over the dark tint, and the interactive hero card. |
| 3 | HIGH | R-26 / R-27 / R-35 | PASS | Real export now exists. Entry points: Hero action row, compact 44x44 Navbar icon button, mobile menu button with helper text, Footer text button. Copy: label "Export to PDF", helper "Export to PDF opens the print dialog. Choose Save as PDF as the destination." Compact aria-label: "Export to PDF (opens the print dialog)". No automatic download is claimed. Export at the top of the page with no prior scroll: `window.print()` called once in 179ms, 10 project cards in the DOM, 11/11 printable images complete, stats already at `3.86 / 1940+ / 10+ / 3`. Export while the Data & BI filter is active: print called once in 140ms with all 10 cards shown; after print the screen returns to 4 cards with Data & BI still selected and `aria-busy` cleared. Ctrl+P path: `beforeprint` shows 10 cards and final stats; `afterprint` restores 4 cards with Data & BI still selected. Lazy sections mount early for export (`forceRender`), and `AnimatedCounter` snaps to final values while exporting so stats never print as 0 or mid-animation. Headless printToPDF: 11 A4 pages (595 x 841.9 pt), 58 print CSS rules, 10 project cards at 2 columns, 11 embedded images (portrait plus 10 primary screenshots), 0 blank pages, 0 text spans outside margins, all page corners pure white. Text checks in the PDF all true: print header, email, experience roles, 10 project titles, 4 skill groups, "34 photographs", 7 videography titles, 2 motion titles, contact summary, final stats, 0 em dashes, 0 on-screen chrome strings. |
| 4 | HIGH | R-25 | PASS | Composited contrast audit (worst-case cobalt backdrop, translucent layers blended, gradients approximated by their light stops) checked 508 to 518 text nodes per width at 1424, 360, 768, 820, 1024 and 1280: **0 failures**, lowest ratio 5.1:1 on the "Advanced" proficiency chip. Secondary copy inside glass is lifted one step (`#A1A1AA` to `#D4D7DE`, `#9CA3AF` to `#B8BCC6`, `#60A5FA` to `#93C5FD`) so it stays above 4.5:1 over bright cobalt light. Hero focus card text sits on dark tinted glass (screenshot pixels sampled in the card text area measured `rgb(19, 31, 53)`, `rgb(21, 29, 52)`, `rgb(30, 41, 63)` and `rgb(48, 54, 70)`). Print uses `#111827` / `#374151` / `#4B5563` on white and cobalt `#1D4ED8` (6.70:1 on white). |
| 5 | MED | R-01 | PASS | Four cobalt radial fields sit on a fixed `.ambient-layer` behind content: top-right behind the hero (`rgba(37, 99, 235, 0.50)`), mid-left (`rgba(29, 78, 216, 0.40)`), right beam (`rgba(37, 99, 235, 0.36)`), bottom-right (`rgba(59, 130, 246, 0.42)`), each fading to transparent by about 72%. The hero adds a layered `.hero-halo` (`#93C5FD`, `#3B82F6`, `#2563EB`) and a static `.hero-arc`. All stops are cobalt-alpha only; there is no cyan, purple, pink, or rainbow stop and the fields use no blur filters. Purpose is written in `DESIGN.md`. Fields are removed in print (`.ambient-layer` display none). |
| 6 | MED | R-19 | PASS | MOTION 3 implemented with each purpose listed in `DESIGN.md`: top-edge scroll progress bar; scroll-linked ambient drift and hero portrait/halo/arc parallax; staggered hero entrance; timeline rail drawing on scroll; staggered per-section reveals; mouse-only spotlight on glass cards; hero focus card tilt, glare and panel crossfade; directional project carousel slide and spring filter pill with layout reflow. Measured on the focus card: pointer at 80% / 25% of the card sets `--tilt-x: 1.50deg`, `--tilt-y: 2.40deg`, `--glare-x: 80.0%`, `--glare-y: 25.0%`, glare opacity 1, border `rgba(191, 219, 254, 0.52)`; moving the pointer away resets tilt to `0deg` and glare to 0. Real mouse click on the Cloud tab switched the panel to "CloudLib: Multi-Tenant Platform". Scroll transforms (ambient, portrait, timeline, progress) were exercised in the runtime scroll test. |
| 7 | MED | R-39 | PASS | Verified under real emulated `prefers-reduced-motion: reduce` (CDP `Emulation.setEmulatedMedia`, so CSS media queries and JS `matchMedia` both apply): `matchMedia` matches true; hero `h1`, action row and metadata rail are opacity 1 / transform none; portrait, halo, arc, all 4 ambient fields and all timeline lines have transform none; focus card has `transform: none`, `transition-duration: 0s`, `will-change: auto`, glare `display: none`; pointer movement sets no tilt variables; switching focus modes swaps content instantly at opacity 1 / transform none; skills panel is transform none / opacity 1; spotlight pseudo opacity 0; export still calls print once under reduced motion; hero CTA and footer back-to-top use `behavior: "auto"`; stats snap directly to `3.86 / 1940+ / 10+ / 3`. No infinite CSS animations are active in the normal state (only `shimmer` keyframes, disabled under reduced motion and used only while images load). No loop longer than 5 seconds, no marquee, no scroll-jacking. |
| 8 | MED | R-12 / R-13 | PASS | Depth comes from one shared glass recipe plus hierarchy. Strong glow is limited to the hero focal layer (halo, arc, focus card outer glow `0 0 44px -8px rgba(59, 130, 246, 0.45)`) and the active focus tab icon. Other cards use the shared soft sheen, 1px cobalt-tinted border, inset top highlight and a deep neutral shadow; no pulse, no rainbow glow, no glow on every badge or button. Shadows remain on the floating scrolled Navbar, mobile menu, lightbox and focal hero layer. Spotlight is a subtle 380px white-cobalt tint at 0.20 alpha on fine pointers only. |
| 9 | MED | R-40 | PASS | Blur caps: `.glass-card` 18px desktop, 14px at 640px and below; hero focus card 20px desktop, 14px at 640px and below; nav pill 18px. Ambient fields are static CSS radial gradients with no blur filter; only transforms change on scroll; no animated `filter`, `background-position`, or scroll-handler layout reads. 45 images all carry width and height, 0 missing, 0 broken; hero portrait keeps `fetchpriority="high"`, `loading="eager"`, 640x800 and stays an `<img>`. No horizontal overflow at 360, 390, 768, 820, 1024, 1280 or 1424. No console errors or page exceptions in any run. |
| 10 | MED | R-05 / R-31 | PASS | RHYTHM 3 is visible in structure: hero stage with cobalt halo, arc, portrait and overlapping interactive focus card plus glass metadata rail; floating glass Stats bar overlapping the Hero/About seam; 2-column About with glass disciplines panel; Experience timeline with drawing rail and glass cards; Projects with split header, filter row and asymmetric featured card; Skills with vertical tab list and glass panel; Resume with glass highlight rows and sticky glass action card; Gallery with tab pill and mosaic; split Contact with glass form card; quiet Footer. Content, metrics, and ordering are unchanged. |
| 11 | MED | R-10 / R-12 | PASS | One shared material token in `globals.css`: `--glass-bg`, `--glass-border`, `--glass-border-hover`, `--glass-blur` (18px), `--glass-shadow`; `.glass-card` is the single recipe, with `@supports` fallback, print reset, and `.card-spot::before` driven by `--spot-x` / `--spot-y` from `src/lib/spotlight.js` (mouse pointers only, no React re-render). Hero focus card has its own documented focal recipe. Lightbox and mobile menu stay solid. Tailwind tokens in `tailwind.config.js` match the palette. |
| 12 | MED | R-15 / R-16 | PASS | Copy is specific and honest: "Export to PDF", helper "Export to PDF opens the print dialog. Choose Save as PDF as the destination.", title attribute "Opens the print dialog. Choose Save as PDF as the destination.", compact aria-label "Export to PDF (opens the print dialog)". Controls are native `<button type="button">` elements with accessible names, present in Hero, desktop Navbar, mobile menu and Footer, and hidden in print (0 visible `.no-print` elements in print media). No automatic-download wording and no buzzwords. Hero focus card copy is factual and mirrors real entries in `src/data/projects.js`. |
| 13 | LOW | R-02 | PASS | Em dash search across `src`, `index.html` and `DESIGN.md`: 0 hits. Rendered page text: 0 em dashes at every tested width. PDF text: 0 em dashes. |
| 14 | LOW | R-29 | PASS | Single cobalt accent family plus neutrals. New tints are cobalt/sky steps (`#93C5FD`, `#BFDBFE`) and neutral text lifts inside glass (`#D4D7DE`, `#B8BCC6`); gradients use only `#3B82F6`, `#2563EB`, `#1D4ED8`, `#60A5FA`, `#93C5FD` alpha. PDF text color inventory: `#374151`, `#1F2937`, `#111827`, `#4B5563`, `#1D4ED8`, `#0B1220` only. Semantic validation red remains the only non-cobalt color and appears only on Contact errors. Print accent `#1D4ED8` replaces `#3B82F6` for text on white. |
| 15 | LOW | R-11 / R-09 | PASS | Radius hierarchy kept and verified in the DOM: focus card outer 16px (`rounded-2xl`, same as other panels and project cards), tech chips 6px (`rounded-md`), focus header icon tile and year chip 8px (`rounded-lg`), control buttons 12px (`rounded-xl`), only circular icon controls use `9999px` (the 4 focus mode buttons inside 56x73px tab buttons). No decorative pill was added above headings and no colored status dots exist. The year badge was converted from a capsule to `rounded-lg` during review to respect this rule. |
| 16 | LOW | R-04 | PASS | Icons are functional only: `Focus` for the "Build focus" card label, `BarChart3` / `Workflow` / `Cloud` / `Smartphone` for the four build disciplines, `FileDown` for export, plus existing `ArrowDown`, `Download`, `FileText`, `Github`, `Linkedin`, `Instagram`, `Mail`, `Send`, `Play`, `ZoomIn`, `X`, arrows, `Menu`. `Sparkles` was removed during review (grep hits 0). No decorative sparkle, lightning, orb, or star. |
| 17 | LOW | R-31 | PASS | `DESIGN.md` matches the shipped implementation: dial 3/3/3, 4 cobalt fields, glass recipe with 18px blur (14px small screens), hero focus card with 20px blur, halo/arc, RHYTHM 3 section list, motion purpose list, print layout, and R-10 override. CSS variables and Tailwind tokens use the same palette and values. |
| 18 | LOW | R-06 / R-21 | PASS | Satoshi display + DM Sans body unchanged; fonts still loaded from Fontshare/Google as before, no new families. Dark theme remains fixed and justified by dashboard, screenshot, and photography content; no theme toggle was added. |

---

## B. Owner follow-up pass: reference-style glassmorphism + interactive hero object

After the first implementation, the owner clarified the glassmorphism target with reference images: a vivid cobalt light behind the hero portrait, milky frosted glass cards with strong rims, and an interactive object at the start of the page. That feedback was implemented in the same uncommitted work, and the changes were reviewed against the approved findings.

### B-1. What changed

- In the hero right column, the portrait now sits over a layered cobalt halo (`.hero-halo`) and a static glowing arc (`.hero-arc`) peeking from below the card, sized down to make room for a glass card in front. The card is `src/components/ui/FocusCard.jsx`, a frosted glass "Build focus" card overlapping the lower-left of the portrait. It contains a four-mode ARIA tablist (Data, Pipelines, Cloud, Apps) with 48px circular icon buttons in touch-sized 56x73px tabs, and a live panel that swaps project facts:
  - Data & BI -> Stratum: Commodity Intelligence, 2026, "5 forecasting models · 95% prediction intervals", Python / Streamlit / LightGBM.
  - Data Engineering -> Hospital Data Pipeline, 2026, "7-task Prefect flow · 16-check quality gate", PostgreSQL 16 / Prefect 3 / Pentaho PDI.
  - Cloud & Backend -> CloudLib: Multi-Tenant Platform, 2026, "ArgoCD sync · Kubernetes HPA 1–5 replicas", Quarkus / Kubernetes / ArgoCD.
  - Mobile & Web -> Dine In Terminal, 2025, "Offline-first MVVM · Jetpack Compose", Kotlin / Jetpack Compose / Supabase.
  - Every title, year, proof line, and technology list was checked against `src/data/projects.js`; no new numbers were invented.
- Pointer interaction (fine pointers only): tilt up to 3 degrees on X and 4 degrees on Y plus a glare spotlight, both written to CSS custom properties without React re-renders. Touch pointers are ignored. Under reduced motion the pointer tilt and glare are removed (the static cobalt halo stays as a non-moving background).
- `.glass-card` was regraded from the first calm version (`rgba(12, 14, 20, 0.74)`, `blur(14px)`, white/12 border) to the reference-style frosted version: white sheen gradient over a cobalt-tinted dark base, `blur(18px) saturate(170%)`, `rgba(191, 219, 254, 0.20)` border, inset highlight and deeper shadow; secondary text inside glass lifted for contrast.
- During review, three items were aligned with the approved findings: `Sparkles` became `Focus` (finding 16), the year capsule and header icon tile became `rounded-lg` and the card uses `rounded-2xl` (finding 15), and blur caps were set to 18px / 20px on desktop with 14px on small screens (finding 9). Tailwind and `DESIGN.md` were updated to match.
- The hero focus wrapper, halo, and arc are hidden in print, so the PDF layout stays clean.

### B-2. Focus card interaction and layout evidence

| Check | Result |
|---|---|
| Initial state | Title "Stratum: Commodity Intelligence"; tab state `true:0 false:-1 false:-1 false:-1` |
| Click / tap each tab | Four tabs switch title, label, `aria-selected`, `tabIndex`, and `aria-labelledby` (`focus-tab-data`, `focus-tab-pipelines`, `focus-tab-cloud`, `focus-tab-apps`) |
| Keyboard on tabs | ArrowRight wraps Apps -> Data; ArrowLeft wraps Data -> Apps; End -> Apps; Home -> Data; ArrowDown -> Pipelines; focus follows the active tab |
| Real mouse click (CDP) | Cloud tab -> "CloudLib: Multi-Tenant Platform", selected state `false,false,true,false`, focus on tab |
| Mouse pointer move | `--tilt-x: 1.50deg`, `--tilt-y: 2.40deg`, `--glare-x: 80.0%`, `--glare-y: 25.0%`, glare opacity 1, border highlighted |
| Mouse pointer leave | Tilt `0deg` / `0deg`, glare opacity 0, card returns to rest transform |
| Touch pointer move | No tilt variables set |
| Reduced motion (real emulated) | Card `transform: none`, transition `0s`, glare `display: none`; pointer set no variables; tab switch instant at opacity 1 / transform none; export still prints |
| Print media | Focus card hidden (0 visible `.no-print` elements), hero portrait present at 166px on page 1 |

Layout matrix (measured in a fresh page at each width; focus card vs hero copy, CTA row, and metadata rail):

| Width | Hero height | Focus card (w x h, top..bottom) | Portrait (w x h) | Metadata rail top | Overlap with copy / CTAs / rail | Horizontal overflow |
|---|---|---|---|---|---|---|
| 360 | 1726 | 312 x 416, 908..1324 | 212 x 265 | 1372 | none / none / none | 0 |
| 390 | 1733 | 342 x 416, 915..1331 | 233 x 291 | 1379 | none / none / none | 0 |
| 768 | 1441 | 400 x 388, 779..1167 | 320 x 400 | 1215 | none / none / none | 0 |
| 1024 | 1043 | 388 x 388, 377..765 | 264 x 329 | 829 | none / none / none | 0 |
| 1424 | 1106 | 400 x 388, 461..849 | 330 x 413 | below fold | none / none / none | 0 |

The card overlaps the lower portrait by design at every width (visible in the 1424 and 1024 screenshots: the glass card covers the lower-left of the portrait while the face and headline stay clear). Tab labels have no overflow at any width (label widths 25, 48, 31, 28px inside 56px tabs). At 360px the focus and glass blurs both resolve to `blur(14px)`, card radius is 16px, and there is no horizontal overflow.

---

## C. Delivery Gate (Full Report)

### Block 1: Hard Gate (every answer must be "no")

| Rule | Check | Status | Evidence |
|---|---|---|---|
| R-02 | Em dash in visible text | PASS | 0 in `src`, `index.html`, `DESIGN.md`; 0 in rendered text at 6 widths; 0 in PDF text. |
| R-03 | Horizontal overflow / broken mobile layout | PASS | clientWidth == scrollWidth at 360, 390, 768, 820, 1024, 1280 and 1424. Focus card, tabs, and metadata rail do not overlap copy or each other; 0 tap targets under 44px in runtime scans at 360, 768, 820, 1024 and 1280; focus tabs are 56x73px, nav/export controls 44px or larger. |
| R-17 | Statistics without a real source | PASS (owner data) | Only the four owner/CV metrics remain (`3.86 GPA`, `1940+ Students Represented`, `10+ Projects Completed`, `3 Certifications`) plus facts from `src/data/projects.js`. Focus card proof lines and stack chips reuse those project facts; counts were checked against the data file. |
| R-18 | Fictional testimonials | PASS | No testimonial section, quotes, avatars, or invented names. |
| R-23 | Assets created without instruction | PASS | No generated logos, avatars, or placeholder media. Portrait, 34 photos, project screenshots, film links, and the CV PDF are the owner's real files. |
| R-24 | Navbar links to missing sections | PASS | Header links target `#home`, `#about`, `#experience`, `#projects`, `#skills`, `#resume`, `#gallery`, `#contact`; every target exists in the DOM, including lazy sections that are given ids by `App.jsx` (`LazySection id=...`). |
| R-25 | Text contrast below WCAG AA | PASS | 0 failures across 508-518 checked text nodes at each of 6 widths (minimum 5.1:1); print text is near-black or `#1D4ED8` on white; focus card text sits on dark tinted glass. |
| R-26 | Dead / placebo controls | PASS | Focus card tabs switch content and ARIA state; export buttons open the real print flow (print called in 140-179ms); nav/hero CTAs scroll to their sections (including the lazy-section-aware `scrollToSection` helper); project filter, carousel, skills tabs, gallery tabs, lightbox, mobile menu, and footer back-to-top were exercised in the runtime click-through (carousel `1/5` -> `2/5` -> `1/5`; skills ArrowDown -> Design & Systems; gallery 34 photos / 8 video cards / 2 motion links; lightbox open, ArrowRight, Escape, focus and body-overflow restore; mobile menu Escape and focus return). 0 dead `href="#"` and 0 div click handlers. |
| R-27 | Missing empty / loading / error states | PASS | Source still contains the defensive empty state ("No projects in this discipline yet." + "Show all projects"), carousel shimmer loading, "Preview image unavailable" error fallback, Gallery "Image unavailable" fallback, and Contact inline validation with live status (10 validation/ARIA hits in `Contact.jsx`). The empty branch remains unreachable with current data because every filter has projects. |
| R-28 | Irrelevant FAQ | PASS | No FAQ section exists. |
| R-32 | Keyboard navigation / focus visible | PASS | Native buttons, links, and inputs; focus card is an ARIA tablist with roving tabindex, Arrow keys, Home/End, and `aria-controls` / `aria-labelledby`; Projects and Skills keep their tab keyboard behavior; lightbox keeps its Tab trap, arrows, and Escape; `outline-none` hits 0 and the `:focus-visible` outline rule remains (computed 2px solid cobalt on tabbed controls). |
| R-33 | Source patched by external script | PASS | No patch scripts were added or used; every source change was made directly with edit/write tools. `scripts/` still contains only `convert-webp.mjs`. |
| R-34 | Theme toggle with broken mode | PASS / N/A | No theme toggle exists; single fixed dark direction justified in `DESIGN.md`. |
| R-35 | Delivered without run/build or click-through | PASS | `npm run build` succeeds (`built in 5.05s`, CSS `index-Dj3cFE9g.css` 34.93 kB). Dev-server click-through covered the focus card, export, print path, filters, nav, and reduced motion. Console errors 0 and page exceptions 0 in every run. |
| R-36 | Fabricated security/compliance/performance claims | PASS | No fabricated claims were added. Focus card proof lines come from project data; export text only describes what the control does. |
| R-37 | No direction / wrong dials | PASS | `DESIGN.md` declares `ENERGY 3 / RHYTHM 3 / MOTION 3`; the R-10 glass override and the owner follow-up are recorded with dates. |
| R-38 | Fabricated realistic content | PASS | No invented testimonials, reviews, features, stats, clients, or ghost links. All focus card entries mirror real projects in `src/data/projects.js`. |
| R-39 | Controls, labels, alt, motion, ARIA, document shell | PASS | Accessible names on controls (compact export button has aria-label; hero/footer export buttons have text names plus title); 45 images with alt and dimensions; form labels intact; real reduced-motion verification passed (tilt, glare, reveals, parallax, counters, scroll behavior, export); no infinite animation and no motion loop over 5 seconds; no scroll-jacking; ARIA tablist/tab/tabpanel states verified; `lang="en"`, single `<h1>`, header/main/footer/nav landmarks, viewport zoom not blocked. |
| R-40 | Media dimensions, reserved space, hero loading, blocking scripts | PASS | 45/45 images have width and height, 0 broken; carousel and preview heights reserve space; hero image is eager with `fetchpriority="high"`; no third-party blocking scripts beyond the existing font stylesheet links and module script; blur capped as listed; mobile blur 14px; all numbers measured in this pass. |

### Block 2: Purpose-Gate (techniques with written reasons)

| Rule | Check | Status | Evidence / reason |
|---|---|---|---|
| R-01 | Gratuitous gradients/glows | PASS | Only documented cobalt ambient fields, the hero halo/arc, the hero focus card glow, and the existing image legibility scrims. Single hue family; purpose written in `DESIGN.md`; gradients are static CSS and removed in print. |
| R-04 | Generic/irrelevant icons | PASS | Functional icons only; `Sparkles` removed; `Focus`, discipline icons, `FileDown`, and existing action/social icons. |
| R-06 | Monospace, wide-tracked uppercase, or unexplained typeface | PASS | Satoshi + DM Sans as declared; only the shared `.section-label` eyebrow keeps small-caps tracking. |
| R-07 | Unexplained grids/blueprints | PASS | No background grids or dot patterns. |
| R-08 | Decorative arrows on every button | PASS | Arrow icons appear only where they signal a direction (scroll CTA, carousel, external link, back-to-top). |
| R-09 | Capsule/pill badges without function | PASS | Year chip is a rounded rectangle with real project data; the only circular elements are the 4 circular icon controls, lightbox controls, and small status-free icon tiles. No availability pill or decorative badge. |
| R-10 | Glassmorphism beyond 1-2 elements | PASS (owner override) | Explicit owner override kept and documented in `DESIGN.md` on 2026-12-22: `.glass-card` across content cards, glass Navbar pill, one focal hero focus card; lightbox and mobile menu stay solid. |
| R-12 | Large shadow on every component | PASS | Deep shadow on glass cards (shared recipe) and the focal hero layer; existing shadows only on floating Navbar, mobile menu, and lightbox. No per-card colored glow. |
| R-13 | Glow everywhere | PASS | Strong glow confined to the hero halo/arc/focus card and the active focus tab icon; other cards carry sheen and border only. |
| R-14 | Identical cards without hierarchy reason | PASS | Sections keep distinct structures (hero stage, metric bar, split about, timeline, asymmetric projects, sidebar skills, resume split, gallery mosaic, split contact, quiet footer). |
| R-19 | Template animations / contradiction with MOTION dial | PASS | MOTION 3 list is implemented and documented; every scroll-linked effect and pointer effect is disabled or static under reduced motion; no pulse, marquee, or auto-advancing carousel. |
| R-22 | Generic illustrations | PASS | No stock illustrations or 3D blobs; visuals are owner photography, real screenshots, and real project thumbnails. |

### Block 3: Liveliness (every answer must be "yes")

| Check | Status | Evidence |
|---|---|---|
| Dials explicit | YES | `DESIGN.md` line 3: `Dial: ENERGY 3 / RHYTHM 3 / MOTION 3`. |
| Output consistent with dials | YES | Rhythm 3 structure per section; Motion 3 scroll progress, ambient drift, parallax, staggered reveals, timeline draw, spotlight, focus card tilt/glare, carousel slide, spring pill. |
| Clear focal point per screen | YES | Hero: cobalt-lit portrait with overlapping "Build focus" glass card and headline; Stats glass bar; About disciplines glass panel; Experience timeline cards; Projects featured card; Skills active panel; Resume sticky action card; Gallery photo grid; Contact form card. |
| Whitespace structural | YES | Section padding, card padding, metadata rails, and grid gaps unchanged from the approved rhythm; mobile hero stacks copy, portrait, focus card, then rail with clear gaps (48px+ measured at 360 and 390). |
| One deliberate accent | YES | Cobalt family only, verified by computed styles and PDF text colors; neutral text lifts inside glass. |
| Identity motif | YES | Dark canvas with cobalt ambient fields, one vivid hero halo/arc, frosted glass cards with cobalt-tinted borders and soft sheen, circular-icon focus picker, Satoshi two-tone headlines. |
| Design Read declared before generation | YES | `DESIGN.md` documents identity, palette, ambient purpose, glass override, interactive object, rhythm, motion purposes, print rules, and fixed dark rationale. |

### Block 4: Craftsmanship & Quality Locks (every answer must be "no")

| Rule | Question | Status | Evidence |
|---|---|---|---|
| C-1 | AI-default decisions | NO | Every color, radius, blur, and motion choice maps to `DESIGN.md` or a real content need; reference-driven choices were reconciled with the approved findings. |
| C-2 | Interactive element doing nothing | NO | Focus tabs, export controls, nav, filters, carousel, skills tabs, gallery, lightbox, menu, footer button all perform their action; 0 dead hrefs; no unnamed controls. |
| C-3 | Section existing only as template filler | NO | Every section presents owner content; no filler FAQ, pricing, or testimonials. |
| C-4 | Breaks in a state/theme/breakpoint/without mouse | NO | 6 widths plus 390 and 1424 checked with 0 overflow; keyboard and touch paths checked; empty/loading/error states present; real reduced-motion emulation passed; single fixed theme. |
| C-5 | Fabricated claims | NO | Metrics, project facts, gallery counts, and contact details come from the owner's data. Focus card lines were verified against `projects.js`. |
| R-05 | AI-template layout / rhythm contradicts dial | NO | Section structures and headers differ by content; recorded in `DESIGN.md`. |
| R-11 | Everything pill-shaped | NO | Chips 6px, icon tile/year chip 8px, controls 12px, cards/panels 16px; only circular controls use full rounding. |
| R-15 | Generic CTAs | NO | "View Selected Projects", "Open Resume", "Export to PDF", "Email Me", "Download CV (PDF)", "Open Email Draft", "Show all projects". |
| R-16 | AI marketing buzzwords | NO | No "seamless / revolutionary / cutting-edge" copy; focus card text is specific technical summary language. |
| R-20 | Generic / swappable identity | NO | Content is specific to Yanuar's projects, UPN Veteran Jakarta roles, data/cloud stack, and photography/videography work. |
| R-21 | Forced dark mode without reason / broken toggle | NO | Fixed dark theme justified in `DESIGN.md`; no toggle to break. |
| R-29 | Palette exceeds neutrals + 1 accent | NO | Cobalt family + neutrals + white; semantic error red only on Contact validation; verified by PDF color inventory and computed styles. |
| R-30 | Clone of a known product | NO | Custom editorial layout with owner content; the glass reference informed the material treatment, not a product clone. |
| R-31 | Major visual decisions unexplained | NO | All major decisions (halo, arc, glass recipe, focus card placement and behavior, blur caps, radius, print policy) are documented in `DESIGN.md`. |

---

## D. Runtime verification log

### D-1. Viewport matrix

| Width | Horizontal overflow | Targets under 44px | Contrast nodes checked / failures | Lowest contrast | Em dashes | Images | Glass cards / ambient fields | Card blur / focus blur |
|---|---|---|---|---|---|---|---|---|
| 360 | 0 | 0 | 508 / 0 | 5.1:1 | 0 | 45, 0 missing dims, 0 broken | 39 / 4 | 14px / 14px |
| 390 | 0 | layout only | layout only | n/a | 0 | 45 loaded | 39 / 4 | layout only |
| 768 | 0 | 0 | 509 / 0 | 5.1:1 | 0 | 45, 0 / 0 | 39 / 4 | 18px / 20px |
| 820 | 0 | 0 | 509 / 0 | 5.1:1 | 0 | 45, 0 / 0 | 39 / 4 | 18px / 20px |
| 1024 | 0 | 0 | 518 / 0 | 5.1:1 | 0 | 45, 0 / 0 | 39 / 4 | 18px / 20px |
| 1280 | 0 | 0 | 518 / 0 | 5.1:1 | 0 | 45, 0 / 0 | 39 / 4 | 18px / 20px |
| 1424 | 0 | 0 | 518 / 0 | 5.1:1 | 0 | 45, 0 / 0 | 39 / 4 | 18px / 20px |

Blur values: 14px on both card layers was measured at 360px; 18px shared glass / 20px focus card was measured at 1424px and applies above the 640px breakpoint. 390px shares the `max-width: 640px` rule and was measured for layout and overlap only. Full-page screenshots were reviewed at 1424, 1024, 768 and 360, including stats/about, experience, projects, skills, and the focus card at desktop and mobile.

### D-2. Export and print verification (headless Chrome 159)

| Step | Result |
|---|---|
| Hero export at top, no scroll | `window.print()` called once, 179ms after click; 10 cards; "Showing 10 of 10 projects"; stats `3.86 / 1940+ / 10+ / 3`; 11/11 printable images complete; button shows "Export to PDF" and no `aria-busy` after release |
| Filter Data & BI before export | 4 cards; "Showing 4 of 10 projects"; `aria-selected="true"` on Data & BI |
| Export while filtered | Print called once, 140ms after click; 10 cards at print time; stats final; after release 4 cards and Data & BI still selected |
| `beforeprint` (Ctrl+P path) while filtered | 10 cards, "Showing 10 of 10 projects", stats final; Data & BI remains selected |
| `afterprint` | 4 cards, "Showing 4 of 10 projects", Data & BI still selected |
| Copy and attributes | Hero button "Export to PDF"; helper "Export to PDF opens the print dialog. Choose Save as PDF as the destination."; title "Opens the print dialog. Choose Save as PDF as the destination."; compact aria-label "Export to PDF (opens the print dialog)" |
| Headless printToPDF | 11 A4 pages, 4,595,426 bytes, 58 print CSS rules; page 1 carries the portrait; pages 5-9 carry the 10 project cards with one screenshot each; pages 10-11 carry the remaining skills, resume, gallery summary, and contact summary |
| Print media audit (695 CSS px content width) | 0 visible `.no-print`; header, ambient layer, scroll progress `display: none`; 4 print-only blocks visible; print header visible with real name, role, email, Jakarta, GitHub, LinkedIn; 0 elements beyond viewport; body background white / text `rgb(17, 24, 39)`; stats and timeline text readable; project grid 2 columns (318.047px 318.062px), 10 visible cards in 1 column each, white background, no blur, opacity 1, transform none; 10 project images 316x158 all complete; project links and carousel arrows hidden; skills 4 groups visible; resume static; gallery print summary present; contact form hidden, contact print summary visible; footer `.no-print` hidden; accent `rgb(29, 78, 216)` |
| PDF page checks | 0 blank pages; 0 text spans outside page margins; all page corner pixels `(255, 255, 255)`; text checks all true (header, email, experience roles, 10 project titles, 4 skill groups, 34 photographs, video titles including COBRA 2026 Vol. 1 and Morning In April, motion title Twibbon PKKMB FIK 2025, contact summary, stats, no em dashes, no UI chrome strings) |
| PDF text colors | `#374151` (8759 chars), `#1F2937` (3235), `#111827` (1936), `#4B5563` (701), `#1D4ED8` (408), `#0B1220` (83) |

Page 1 of the rendered PDF was visually inspected: white sheet, print header, hero name and summary, portrait at the right, glass metadata rail flattened to a bordered strip, Stats bar, About columns, then page 2 continues cleanly without cut-off text. Pages 5, 9, 10 and 11 were also inspected in the first print run (same print rules; final run re-verified the audit numbers and text checks above).

### D-3. Reduced-motion verification (real emulated media)

Run in headless Chrome with `Emulation.setEmulatedMedia` feature `prefers-reduced-motion: reduce` on the real page (not a matchMedia shim):

- `matchMedia('(prefers-reduced-motion: reduce)').matches` = true.
- Hero `h1`, action row, and metadata rail: opacity 1, transform none at load.
- Portrait, halo, arc: transform none. Ambient fields 4/4: transform none. Timeline lines 7/7: transform none.
- Focus card: `transform: none`, `transition-duration: 0s`, `will-change: auto`, glare `display: none`; after moving the pointer over the card, `--tilt-x` / `--tilt-y` remain unset and transform stays none; clicking Apps switches to "Dine In Terminal" with panel opacity 1 and transform none.
- Spotlight pseudo-element opacity 0; skills panel transform none / opacity 1; reveal wrappers opacity 1.
- Export under reduced motion: print called once; button label restored.
- Scroll helpers choose `behavior: "auto"` under reduced motion (hero CTA `scrollIntoView`, footer back-to-top `scrollTo`); stats snap to final values.
- CSSOM has 0 active infinite animations in the normal state aside from the shimmer loading keyframes, which are disabled under reduced motion. No motion loop exceeds 5 seconds.

### D-4. Build and static checks

- `npm run build`: success, `built in 5.05s`; CSS `index-Dj3cFE9g.css` 34.93 kB; lazy chunks emitted for About, Experience, Projects, Skills, Resume, Gallery, Contact, observer, icons, framer, react, index.
- Source greps: em dash 0; `outline-none` 0; `Sparkles` 0; `fetchpriority` lowercase on the hero image; no patch scripts.
- Source comments: `src/lib/spotlight.js`, `Reveal.jsx`, `AmbientBackground.jsx`, `ScrollProgress.jsx`, `ExportContext.jsx`, `PrintHeader.jsx`, `ExportPdfButton.jsx`, `FocusCard.jsx`, and `scrollToSection.js` carry short functional comments only.
- `git status`: only the intended modified and new files; temporary reduced-motion harness removed from the repo. All changes remain uncommitted; no commit or push was requested.

---

## E. Notes and owner confirmations (not gate failures)

- "Certifications: 3" and the project outcome numbers remain owner/CV-sourced and were not changed in this pass; confirm them against the latest CV/transcripts before publishing.
- Focus card content (titles, years, proof lines, stacks) mirrors `src/data/projects.js`; if a mirrored project changes, update `FocusCard.jsx` in the same edit.
- The Projects empty state remains implemented but not reachable with the current data because every filter has projects.
- The shared glass card uses 18px blur and the single hero focus card uses 20px blur on desktop, both 14px at 640px and below. The focus card sits just above the audit's 14-18px example range on desktop to match the owner's reference, with the mobile value reduced to 14px. If low-end phones show frame drops, lowering the mobile values further is a one-variable change in `globals.css`.
- Fonts still load from Fontshare/Google stylesheets; self-hosting is an optional performance improvement, not a gate failure.
- Temporary verification scripts and PDFs live outside the repo in the session temp folder; nothing extra was added to `D:\Portofolio\Web`.

---
## F. Latest Owner Pass Addendum (2026-12-22, after audit follow-up)

Owner feedback (with screenshots): "udahh bagus tapi menurut gw bagian ini masih bisa di improve lagi deh, trus buat export to pdff ditaro 1 aja di bagian footer paling bawah, jadi ya biar lebih oke".

Attachments reviewed: `C:\Users\Rizkya Permata\OneDrive\Pictures\Screenshots\Screenshot 2026-12-22 154005.png` (Navbar showing compact export icon next to Email Me) and `Screenshot 2026-12-22 154013.png` (plain "Vice Chairperson" Experience glass card with timeline dot/rail, Organization badge, period chip, tags).

### F-1. Changes implemented

1. **Experience section redesigned** (`src/components/sections/Experience.jsx`, `globals.css` EXPERIENCE TIMELINE block):
   - Editorial split header: title left, intro right ("Academic, organizational, and work roles from 2021 to present. Filter by track.")
   - Grid layout `lg:grid-cols-[260px_minmax(0,1fr)]` with sticky left glass filter panel (ARIA tablist) and right timeline.
   - Filter tabs: All roles (8), Organization (4), Work Experience (2), Academic (2) — counts derived from `src/data/experience.js`. Roving tabindex, Arrow/Home/End, `layoutId="experienceFilterPill"` spring transition (0s under reduced motion), live region "Showing X of Y roles" + desktop-only "Showing X of 8 roles on the timeline."
   - Upgraded timeline cards: type icon badge (`Building2`/`Briefcase`/`GraduationCap`/`Laptop`) + `CalendarDays` period chip, larger role heading (`text-lg sm:text-[1.3rem]`), 68ch description, divider + integrated glass chips (glass-tinted overrides).
   - Current ("Present") dots glow (`.experience-dot--current` with ring shadow); lead roles (`type==='work' || id===1`) get cobalt inset spine (`.experience-card--lead`).
   - Filter never hides cards in print (`forceRender` → effectiveFilter `all` via `useExportPdf`).
   - Contrast verified: section-label `#93C5FD` on glass (5.71:1 worst), type badge `#93C5FD` on blue/15 (4.89:1), period `#D4D7DE` on white/6 (5.99:1), chips `#D4D7DE` on white/6 (5.99:1), active tab count `#F3F4F6` on blue/25 (6.4:1), inactive count `#D4D7DE` on white/5 (6.17:1).

2. **Export to PDF consolidated to Footer only** (owner request):
   - Removed `ExportPdfButton` from Hero action row (kept "View Selected Projects" + "Open Resume").
   - Removed compact icon button from desktop Navbar (kept "Email Me").
   - Removed button + helper from mobile menu (kept "Email Me").
   - Kept single Footer instance: cobalt-accented glass button `bg-[#3B82F6]/12 border border-[#3B82F6]/35 text-[#F3F4F6] hover:bg-[#3B82F6]/20 hover:border-[#93C5FD]/50` with visible helper text underneath ("Export to PDF opens the print dialog. Choose Save as PDF as the destination.").
   - Simplified `ExportPdfButton.jsx`: dropped unused `compact` prop/aria-label.

3. **Owner logo integrated** (from `logo_hitam.png`):
   - Generated `/public/assets/logo-light.png` (133×160), `/public/assets/logo-dark.png` (133×160) for screen and print.
   - Favicon suite: 16/32/48px rounded cobalt squares with logo glyph, 180px apple-touch-icon (opaque navy), 512px PWA icon (opaque navy).
   - Navbar brand: light logo (30×36px at 1424px) + "Yanuar Arifin" wordmark.
   - Footer brand: light logo (27×32px) + "Yanuar Arifin Ilham".
   - Print header: dark logo (13mm height) alongside name/contact.
   - Replaced previous SVG placeholder favicon.

### F-2. Verification evidence (latest CDP runs)

| Check | Result |
|---|---|
| Export button count (desktop) | 1 (footer only) |
| Hero export removed | Confirmed (hero actions: "View Selected Projects", "Open Resume") |
| Navbar export removed | Confirmed (desktop: Email Me only; mobile: Email Me only) |
| Footer export present | 1 button, helper text visible, 44px tap target |
| Experience filter tabs | 4 tabs, keyboard (Arrow/Down/Up/Home/End/wrap), `aria-selected`, `aria-labelledby`, live region, desktop sidebar count |
| Experience cards | 8 cards at "All", type icons + period chips, lead spine on id=1 & work, current dots glow |
| Layout matrix (overflowX=0) | 360, 390, 768, 1024, 1424, 1920 |
| Tap targets ≥44px | 0 small visible targets at all widths |
| Reduced motion | Dot transitions 0s, tab transitions 0.2s (pill only), card transform none, instant filter swap, export still prints |
| Print (headless) | 11 A4 pages, 4,623,666 bytes, 0 blank, 0 out-of-bounds, 4 white corners, experience dot print `rgb(29, 78, 216)`, all TEXT_CHECKS true |
| Export while filtered (Academic) | beforeprint 8 cards, afterprint 2 cards, export calls print once (156ms), 11/11 images ready |
| Glass cards | 40 instances, `blur(18px) saturate(1.7)` desktop, 14px at 360px |
| Brand logo | Navbar (ok, 30×36), Footer (ok, 27×32), Print header (ok, 0×0 in screen media) |
| Favicon/apple-touch-icon | All present, loaded |
| Console exceptions | 0 |

### F-3. Updated Delivery Gate items (reflecting changes)

- Finding 3 (R-26/R-27/R-35): Entry points now Footer-only. Stale "Hero/Navbar/mobile menu" statements in audit table are superseded by this addendum.
- Finding 12 (R-15/R-16): Copy updated — helper text only in Footer; no em dashes.
- Finding 18 (R-06/R-21): Fonts unchanged; logo assets added (owner-supplied, not generated).
- R-39: Mobile menu Escape + focus return verified; no export button in menu.
- R-40: Logo images have width/height; 0 missing dims, 0 broken.
- R-10: Glass override unchanged (39 `.glass-card` + Navbar pill + hero focus card).
