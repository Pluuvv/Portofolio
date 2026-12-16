# Anti-Slop Audit 002 Follow-up (2026-12-16)

Target: `D:\Portofolio\Web` (Vite 5 + React 18 + Tailwind 3 + Framer Motion)
Mode: `after` fix pass
Approved scope: all 24 findings in `audit-002-2026-12-16.md` (HIGH 1-16, MEDIUM 17-19, LOW 20-24)
Direction: `DESIGN.md`, dial `ENERGY 2 / RHYTHM 2 / MOTION 2`
Result: **24 / 24 findings resolved. Build passes. Full Delivery Gate: PASS.**

Verification was run against the running dev server (`http://localhost:5177`) in the browser tool and against the production build (`npm run build`). Every number below was measured, not estimated.

---

## A. Resolution of the 24 findings

| # | Pri | Rule | Status | Fix and measured evidence |
|---|---|---|---|---|
| 1 | HIGH | R-03 | PASS | `Navbar.jsx`: desktop links and Email button show from `lg` (1024px), hamburger is `lg:hidden`. At 768, 820 and 900px the hamburger is visible and desktop nav hidden (header overflow `false`). At 1024px desktop nav spans `x=248..816`, Email button `x=903..995` inside header right `1020` (87px gaps). At 1280px: nav `376..944`, email `1033..1125`. No horizontal page overflow at any width. |
| 2 | HIGH | R-03 | PASS | All interactive controls are at least 44px. Live scan of `a[href]`, `button`, `[role=tab]` in the rendered DOM found 0 targets under 44px at 360, 768, 820, 900, 1024 and 1280px; main page scan of 105 interactive elements also found 0. Carousel arrows measure 44x44, filter tabs `min-h-[44px]`, project links `min-h-[44px]`, gallery tabs 44px tall, play links 48x48, lightbox controls 44x44, nav links `min-h-[44px]`. Brand and footer back-to-top got `min-w-[44px]`/`min-w-[44px]` fixes. |
| 3 | HIGH | R-25 | PASS | `Projects`, `Skills`, `Resume`, `Gallery`, `Contact`, `GalleryLightbox` rewritten. Live DOM counts at every tested width: `.glass` 0, `.grid-pattern` 0, `.section-subtitle` 0, `.text-gradient-blue/purple/orange` 0, `.text-accent-blue` 0, `.animate-pulse` 0. Production CSS contains no definitions for these classes. |
| 4 | HIGH | R-25 | PASS | All copy now uses DESIGN.md colors (`#F3F4F6`, `#D1D5DB`, `#A1A1AA`, `#9CA3AF`, `#60A5FA`). A composited contrast audit (leaf text nodes with known solid backgrounds) checked 437 nodes at 360px, 438 at 768/820/900px and 447 at 1024/1280px: **0 failures below 4.5:1**. Input placeholders resolve to `rgb(156, 163, 175)` (`#9CA3AF`). While verifying this, a stale `base` color token in `tailwind.config.js` was found to generate a `.text-base { color: #080808 }` rule that collided with the `text-base` font-size utility and painted 21-22 text nodes nearly black; the token was renamed to `canvas`, and the pre-fix contrast failures (21-22 per width) dropped to 0. |
| 5 | HIGH | R-02 | PASS | `rg "—" src index.html` returns 0 matches; rendered page text has 0 em dashes at all widths. Connector dashes in project titles/descriptions and gallery titles were replaced (colons or plain connectors). Remaining `–` characters are numeric ranges only (project metrics like `1–6`, `2016–2018`, `5–15`) and the four Resume period ranges (`Aug 2024 – Present`, `2021 – 2024`, `Jan 2026 – Present`, `2022 – 2023`). |
| 6 | HIGH | R-32 | PASS | `Contact.jsx` no longer has `focus:outline-none` or any inline onFocus/onBlur overrides. Source grep for `outline-none` = 0. CSSOM scan of the live page finds exactly one outline rule: `:focus-visible { outline: 2px solid var(--accent-text); outline-offset: 2px }`, which applies to the inputs and textarea. Error fields keep a visible red border in addition. |
| 7 | HIGH | R-39 | PASS | `Gallery.jsx` `CreativeItem` renders `motion.a` when `youtubeId` exists and a plain `motion.div` otherwise; no `onClick` and no `cursor-pointer` on the card. Live page has 0 `div[onclick]`/`div[role=button]` elements. Motion tab renders 2 cards, both native YouTube links. All 105 interactive elements have accessible names. |
| 8 | HIGH | R-26 | PASS | `motionGallery` reduced to the 2 real media items; item 1 has tag and description, the 2 placeholder items are removed. `VideoItem` never renders a disabled play control and the play affordance is a native `48x48` link. Contact no longer claims "Message Sent": the button stays "Open Email Draft", and submitting opens a prefilled `mailto:` (verified intercepted URL: `mailto:yanuararifinilham2019@gmail.com?subject=BI dashboard project&body=Hi Yanuar,...`) and sets a `role="status" aria-live="polite"` region explaining the draft was handed to the visitor's email app, with a direct `mailto:` fallback link. Message stays visible and button label is unchanged. |
| 9 | HIGH | R-39 | PASS | `Projects.jsx` carousel auto-advance (`setInterval`) and hover pause are removed. Verified: counter goes `1/5` to `2/5` on Next click and is still `2/5` after 3.3s (no auto-advance). Dots removed (0 tiny indicators). Arrows are visible 44x44 buttons, counter badge shows `n/total`, container has `role="group"`, `aria-roledescription="carousel"`, `aria-label`. |
| 10 | HIGH | R-40 | PASS | Every image has explicit `width`/`height`. Runtime scan: 45 images, 0 missing dimensions, 0 broken at every tested width. Carousel slides `1600x900`; video and creative thumbs `320x180`; all 34 photos carry measured intrinsic dimensions; lightbox uses the item dimensions (`600x900` for photo 1); hero portrait `640x800`. |
| 11 | HIGH | R-35 | PASS | `Hero.jsx` uses lowercase `fetchpriority="high"` (`fetchPriority` grep = 0). Console logs read 0 errors and 0 warnings after a clean reload, full scroll and all interaction tests. |
| 12 | HIGH | R-32/R-39 | PASS | `GalleryLightbox.jsx` is a real dialog: `role="dialog"`, `aria-modal="true"`, `aria-label="Photograph N of M"` (`"Photograph 1 of 34"`), focus moves to Close on open, body overflow becomes `hidden`. Verified ArrowRight updates to `"Photograph 2 of 34"` with counter `2 / 34`, ArrowLeft returns to 1, Tab from last control wraps to Close and Shift+Tab wraps back to Next, Escape closes and restores focus to the opener thumbnail, body overflow returns to `""`; Close button restores focus to its opener too. Controls are 44x44 solid `#181818`. |
| 13 | HIGH | R-39 | PASS | Removed: Contact CSS pulse, Projects carousel timer. `AnimatedCounter` jumps straight to the final value when `prefers-reduced-motion: reduce` matches. `MagneticButton` skips magnet tracking under reduced motion. `Navbar` `handleNavClick` uses `scrollIntoView({ behavior: 'auto' })` under reduced motion. CSS media block `@media (prefers-reduced-motion: reduce)` sets `scroll-behavior: auto` and disables shimmer; `MotionConfig reducedMotion="user"` is still in `App.jsx`. Verified with a `matchMedia` override in an isolated iframe: counters settled directly on `3.86 / 1940+ / 10+ / 3` (normal mode was still mid-animation at `3.83 / 1925+ / 10+ / 3`), nav jump reached target in <=150ms (`targetY 1058`, `scrollY 1058`), and the Resume CTA transform stayed `none` after a synthetic mousemove. |
| 14 | HIGH | R-33 | PASS | Deleted `scripts/patch-project-links.mjs`, `scripts/fix-encoding.mjs`, `scripts/fix-encoding.js`. `scripts/` now contains only `convert-webp.mjs` (image conversion, not source patching). All fixes in this pass were written directly to source files with edit/write tools. |
| 15 | HIGH | R-27 | PASS | `Projects.jsx`: empty state ("No projects in this discipline yet." + "Show all projects" reset) renders when `filteredProjects.length === 0`; carousel has shimmer loading state while `!loaded && !failed` and an error fallback. Error path verified at runtime: dispatching `error` on the first carousel image removed the image and showed "Preview image unavailable"; clicking Next moved to `2/5`, restored an image and cleared the fallback. Contact has custom validation with `noValidate`, `errors` state, `aria-invalid`, `aria-describedby`, focus moved to first invalid field, and a live status region. Note: all four current project filters return at least 2 projects, so the empty branch is defensive and not reachable through current data; it is implemented in source. |
| 16 | HIGH | R-39/R-32 | PASS | Projects filter tabs: complete tablist/tab/tabpanel with `aria-controls="projects-panel"`, roving `tabIndex`, Arrow/Home/End keys. Verified: click Data & BI gives 4 cards / "Showing 4 of 10" / `aria-selected` + `tabIndex 0` moved; ArrowRight moves to Engineering (2 cards, panel labelled by Engineering tab), End to Web/Mobile/IoT (4 cards), Home to All (10 cards). Skills tabs now use ids `skills-tab-*` + `skills-panel`, `role=tablist/tab/tabpanel`, `aria-selected`, roving tabindex and Arrow/Home/End; verified click (heading "Software & Cloud") and ArrowDown (heading "Design & Systems", active id `skills-tab-design`, panel `aria-labelledby` updated). Gallery tabs expose `aria-pressed` inside `role="group" aria-label="Gallery categories"`; verified pressed states switch and every tab is 44px tall. |
| 17 | MED | R-09 | PASS | Contact availability capsule removed. Replaced by a flat `dl` row with "Based in" and "Availability", separated by borders. Social links use neutral `#D1D5DB` icon tiles on `white/5` (no brand colors), handles in `#A1A1AA`; `target="_blank" rel="noopener noreferrer"` exists only on the three `https://` links, the email tile is a plain `mailto:` with no target. No `.animate-pulse` anywhere. |
| 18 | MED | R-01/R-13 | PASS | Resume card rewritten as solid `surface` cards. Runtime scan of `#resume` finds 0 elements with a CSS gradient background, CTA computed `background-color: rgb(243, 244, 246)`, `color: rgb(8, 8, 8)`, `box-shadow: none`. Icon is a neutral cobalt-tinted square. |
| 19 | MED | R-06 | PASS | Uppercase/wide-tracked micro labels removed from Contact and Resume. Source grep for `uppercase`, `tracking-wider`, `tracking-widest` classes = 0; only the shared `.section-label` style in `globals.css` keeps small caps tracking. Resume category headings, form labels and status labels are sentence case. |
| 20 | LOW | R-29 | PASS | Single accent palette everywhere. `projects.js` no longer has `color`/`accentColor`; `skills.js` stats have no colors; `Skills.jsx` category tabs use one cobalt active treatment and the legend uses cobalt only for "Advanced" (neutral for Intermediate, outlined neutral for Beginner); `SkillChip.jsx` matches. Removed the extra `#93C5FD` tint in favor of `#60A5FA`; removed extra `#222222` hover and `#0D1016`/`#0A0A0A` slide backgrounds. Runtime visible color inventory is DESIGN neutrals + white overlays + cobalt (`rgb(59,130,246)` / `rgb(96,165,250)` and alpha variants), plus semantic `text-red-300` for validation errors. Built CSS hex palette: `#080808 #111111 #181818 #3b82f6 #60a5fa #9ca3af #a1a1aa #d1d5db #f3f4f6` (Tailwind preflight also emits its default `#e5e7eb` border-color reset, which is not applied visually). `tailwind.config.js` now defines DESIGN-aligned tokens with one accent family. |
| 21 | LOW | R-20 | PASS | `MagneticButton.jsx` forwards `...rest` (including `style`, `download`, `aria-*`) and `type` (default `'button'` for buttons). Verified: Resume CTA has computed `bg rgb(243,244,246)`, `color rgb(8,8,8)`; Contact submit button has DOM `type="submit"`. Magnetic motion is skipped under reduced motion. |
| 22 | LOW | R-20 | PASS | Resume has exactly one PDF action: `Download CV (PDF)` with `download="Yanuar-Arifin-Ilham-CV.pdf"`, `href="/assets/resume.pdf"`, no `target`, no "View Online". Runtime `#resume` link count for `resume.pdf` = 1; `GET /assets/resume.pdf` returns HTTP 200. Card heading is "Yanuar Arifin Ilham" with subline "Curriculum Vitae · PDF · ATS-friendly". |
| 23 | LOW | R-05 | PASS | Five sections now have intentionally different headers: Projects uses a split title-left/context-right header plus a filter row; Skills uses a compact label + title only; Resume uses label + title inside the left content column with the action card on the right; Gallery uses a title-left / category-tabs-right row with no paragraph; Contact uses a split info column (headline + specific paragraph) against the form card. |
| 24 | LOW | R-15 | PASS | Contact copy is specific: headline "Tell me what needs building.", description "Send a note about an internship role, a data or BI project, or a web or mobile build. I usually reply within 24 to 48 hours.", and form card "Compose a message" with honest helper text about the email draft. |

### Audit-001 residuals carried into audit-002

All previously open audit-001 items now close: dead classes (3, 14, 15), low-opacity text (4), em dashes (5), Contact focus ring (6), CreativeItem/controls (7), targets and carousel (8, 9), placeholder media and honesty (9, 10), console error (11), reduced motion (11/13), palette (19), header pattern (20), copy (21). The stale-config note is also resolved in `tailwind.config.js`.

---

## B. Delivery Gate (Full Report)

### Block 1: Hard Gate (every answer must be "no")

| Rule | Check | Status | Evidence |
|---|---|---|---|
| R-02 | Em dash in visible text | PASS | 0 in `src`/`index.html`; 0 in rendered text at 6 widths. |
| R-03 | Horizontal overflow / broken mobile layout | PASS | clientWidth == scrollWidth at 360, 768, 820, 900, 1024, 1280px; no element extends past the viewport; full-page scroll and visual screenshot checks of Projects, Skills, Resume, Gallery, Contact and the 360px mobile nav. |
| R-17 | Statistics without a real source | PASS (owner data) | Only the four owner/CV metrics remain (`3.86 GPA`, `1940+ Students Represented`, `10+ Projects Completed`, `3 Certifications`) and project outcomes from the owner's analyses. No invented marketing numbers. Owner should confirm "Certifications: 3" before publishing. |
| R-18 | Fictional testimonials | PASS | No testimonial section, quotes, avatars or invented names exist. |
| R-23 | Assets created without instruction | PASS | No AI-generated logos/avatars/testimonials. Portrait, photos, project screenshots and PDF are the owner's real files; no placeholder media shipped. |
| R-24 | Navbar links to missing sections | PASS | Header hash links: `#home`, `#about`, `#experience`, `#projects`, `#skills`, `#resume`, `#gallery`, `#contact`; all 8 target sections exist (verified in DOM). |
| R-25 | Text contrast below WCAG AA | PASS | 0 failures across 437-447 checked text nodes at 6 widths; placeholders `#9CA3AF`; palette-only colors. |
| R-26 | Dead / placebo controls | PASS | 105 interactive elements, 0 dead `href="#"`, 0 unnamed controls, 0 div click handlers. Every control was clicked or keyed: nav links scroll, mobile menu opens/Escape closes, project filter tabs switch, carousel arrows advance, skills tabs switch, gallery tabs switch, video links open YouTube, photo buttons open lightbox, lightbox closes/restores, contact validates and opens a prefilled mailto draft, Resume downloads the real PDF (HTTP 200). |
| R-27 | Missing empty / loading / error states | PASS | Projects: empty state + loading shimmer + error fallback (error path exercised at runtime). Gallery: photo shimmer + "Image unavailable" fallback + video thumb failure handling. Contact: inline validation errors + live status. See finding 15 note on the defensive empty branch. |
| R-28 | Irrelevant FAQ | PASS | No FAQ section exists. |
| R-32 | Keyboard navigation / focus visible | PASS | Native buttons/links/inputs throughout; roving tabindex + Arrow/Home/End on Projects and Skills tabs; lightbox Tab trap + Escape + arrow keys; focus returned to opener; `:focus-visible` outline rule present and no `outline-none` overrides anywhere. |
| R-33 | Source patched by external script | PASS | 3 patch scripts deleted; `scripts/` holds only `convert-webp.mjs`; all edits made directly in source files. |
| R-34 | Theme toggle with broken mode | PASS / N/A | No theme toggle exists; single intentional dark direction recorded in `DESIGN.md`. |
| R-35 | Delivered without run/build or click-through | PASS | `npm run build` succeeds (`✓ built in 4.85s`); dev server click-through covered every control; console errors 0, warnings 0. |
| R-36 | Fabricated security/compliance/performance claims | PASS | No fabricated claims added. Project outcomes and metrics are owner-sourced (see R-17 note). |
| R-37 | No direction / wrong dials | PASS | `DESIGN.md` sets dial `ENERGY 2 / RHYTHM 2 / MOTION 2` and palette; implementation follows it. |
| R-38 | Fabricated realistic content | PASS | No invented testimonials, features, statistics, reviews or ghost links. Media are real owner assets or real YouTube IDs. |
| R-39 | Controls, labels, alt, motion, ARIA, document shell | PASS | All controls have cursor pointer and accessible names; 45 images all have alt and dimensions; fields all have labels; motion respects reduced motion (measured); no infinite loop or >5s motion; ARIA roles match native elements; `lang="en"`, title set, one `<h1>`, `header`/`main`/`footer`/`nav` landmarks, viewport zoom not blocked, tabs/pressed/tabpanel states verified. |
| R-40 | Media dimensions, reserved space, hero loading, blocking scripts | PASS | 45/45 images with dimensions, fixed carousel/preview heights reserve space, hero image `loading="eager"` + `fetchpriority="high"` + `640x800`; no third-party blocking scripts (only stylesheet links for Satoshi/DM Sans, plus module script); all reported numbers come from this run. |

### Block 2: Purpose-Gate (techniques with written reasons)

| Rule | Check | Status | Evidence / reason |
|---|---|---|---|
| R-01 | Gratuitous gradients/glows | PASS | Only functional scrims remain: Hero portrait bottom fade and carousel caption scrim for text legibility over images. No decorative gradients or glows; Resume gradient/orb/glow removed (0 gradient backgrounds in `#resume`). |
| R-04 | Generic/irrelevant icons | PASS | Lucide icons are limited to functional meanings (GitHub, LinkedIn, Instagram, Mail, Download, FileText, Play, chevrons, close, menu). No sparkle/star/robot/orb decoration. |
| R-06 | Monospace, wide-tracked uppercase, or unexplained typeface | PASS | Satoshi display + DM Sans body are declared in `DESIGN.md`. Uppercase wide tracking removed from Contact/Resume; only the shared `.section-label` eyebrow remains as a consistent navigational label, not per-card technical labels. No monospace blocks. |
| R-07 | Unexplained grids/blueprints | PASS | All `.grid-pattern` markup removed; no background grids or dot patterns. |
| R-08 | Decorative arrows on every button | PASS | ArrowDown is used once on "View Selected Projects" to signal in-page scroll; external-link icon appears only on real external project links. |
| R-09 | Capsule/pill badges without function | PASS | No availability pill, no capsule badges. Tags and filter chips are rounded rectangles (`rounded-md`/`rounded-xl`) with real filtering/proficiency/role meaning. |
| R-10 | Glassmorphism beyond 1-2 elements | PASS | `backdrop-filter: blur` exists only on `.nav-pill` (scrolled Navbar). Production CSS confirms a single blurred element rule. |
| R-12 | Large shadow on every component | PASS | Shadows only on the floating scrolled navbar, the mobile menu panel, and the lightbox image. Cards are flat matte with 1px `white/10` borders. |
| R-13 | Glow everywhere | PASS | No glow effects remain on cards, buttons, badges, icons or backgrounds. |
| R-14 | Identical cards without hierarchy reason | PASS | Structure varies by content: asymmetric project featured card (first card larger screenshot, 2-column grid), sidebar + single skills panel, split Resume highlights + sticky action column, 2/3/4/5-column photo grid, distinct video/creative cards, split Contact info + form. |
| R-19 | Template animations / contradiction with MOTION dial | PASS | Motion 2: entrance fades/short translates, tab crossfades, subtle hover/tap only. No looping animation, no pulse, no auto-advance; reduced motion honored. |
| R-22 | Generic illustrations | PASS | No stock illustrations or 3D blobs; visuals are owner photography, real screenshots and project thumbnails. |

### Block 3: Liveliness (every answer must be "yes")

| Check | Status | Evidence |
|---|---|---|
| Dials explicit | YES | `DESIGN.md` line 3: `Dial: ENERGY 2 / RHYTHM 2 / MOTION 2`. |
| Output consistent with dials | YES | Variation across sections matches the declared RHYTHM 2 sequence (split hero, metric divider, 2-col about, vertical timeline, filterable 2-col projects, sidebar skills, split resume, tabbed gallery, split contact); motion stays at MOTION 2. |
| Clear focal point per screen | YES | Hero headline + portrait; Stats divider bar; Projects "Selected projects" + featured card; Skills active panel; Resume "Download CV (PDF)"; Gallery photo grid; Contact "Tell me what needs building." + form card. |
| Whitespace structural | YES | `section-padding` (88px desktop, 60px mobile), generous card padding, bordered metadata strips. |
| One deliberate accent | YES | Cobalt only (`#3B82F6` fills/borders, `#60A5FA` text), verified by computed color inventory and built CSS palette. |
| Identity motif | YES | Two-tone Satoshi headline with cobalt final phrase, flat matte `#111111` surfaces with 1px white/10 borders, restrained rounded-xl geometry. |
| Design Read declared before generation | YES | `DESIGN.md` documents identity/audience, dark canvas rationale, palette, type, rhythm and motion before this pass; fixes follow it. |

### Block 4: Craftsmanship & Quality Locks (every answer must be "no")

| Rule | Question | Status | Evidence |
|---|---|---|---|
| C-1 | AI-default decisions | NO | Every color, radius, spacing and motion choice maps to `DESIGN.md` or a specific content need. |
| C-2 | Interactive element doing nothing | NO | 105 interactive elements, 0 dead hrefs, 0 unnamed controls; click-through covered all controls (see Block 1 R-26). |
| C-3 | Section existing only as template filler | NO | Every section presents owner content: metrics, about, experience timeline, projects, skills, resume, gallery, contact. No filler FAQ/pricing/testimonials. |
| C-4 | Breaks in a state/theme/breakpoint/without mouse | NO | 6 widths tested with no overflow; keyboard tab/arrow/Escape/Enter paths tested; empty/loading/error states present; reduced-motion behavior verified; single theme only. |
| C-5 | Fabricated claims | NO | Metrics and outcomes are owner/CV-sourced; no fabricated testimonials or stats. Owner confirmation pending for "Certifications: 3". |
| R-05 | AI-template layout / rhythm contradicts dial | NO | Section structures and header patterns intentionally differ (finding 23); not a uniform template. |
| R-11 | Everything pill-shaped | NO | Radius hierarchy: `rounded-md` chips/tags, `rounded-lg` controls/icon tiles, `rounded-xl` buttons/cards, `rounded-2xl` panels, `rounded-full` reserved for circular step/lightbox controls. |
| R-15 | Generic CTAs | NO | "View Selected Projects", "Open Resume", "Email Me", "Download CV (PDF)", "Open Email Draft", "Show all projects" (empty-state reset), "email me directly" fallback. |
| R-16 | AI marketing buzzwords | NO | No "AI Powered / Seamless / Revolutionary / Cutting Edge" copy; text is specific technical and role language from the owner's background. |
| R-20 | Generic / swappable identity | NO | Content is specific to Yanuar's projects, stack, campus roles and photography/videography work. |
| R-21 | Forced dark mode without reason / broken toggle | NO | Dark canvas is justified in `DESIGN.md` (data dashboards, screenshots, photography); no toggle exists to break. |
| R-29 | Palette exceeds neutrals + 1 accent | NO | Two neutral text tiers plus cobalt accent; semantic error red only on validation messages. Checked by runtime color inventory. |
| R-30 | Clone of a known product | NO | Custom editorial layout and content rhythm; no imitation landing-page template. |
| R-31 | Major visual decisions unexplained | NO | Dark matte canvas, single cobalt accent, flat surfaces, frosted-navbar-only rule, radius hierarchy, type pairing and rhythm are documented in `DESIGN.md` and applied throughout. |

---

## C. Runtime verification log

### C-1. Viewport matrix

Each row measured in a fresh 360-1280px iframe after full scroll and entrance-settle wait.

| Width | clientWidth / scrollWidth | Horizontal overflow | Targets < 44px | Contrast nodes checked / failures | Nav mode | Dead class counts | Images missing dims | Em dashes |
|---|---|---|---|---|---|---|---|---|
| 360 | 356 / 356 | none | 0 | 437 / 0 | hamburger | all 0 | 0 / 45 | 0 |
| 768 | 764 / 764 | none | 0 | 438 / 0 | hamburger | all 0 | 0 / 45 | 0 |
| 820 | 816 / 816 | none | 0 | 438 / 0 | hamburger | all 0 | 0 / 45 | 0 |
| 900 | 896 / 896 | none | 0 | 438 / 0 | hamburger | all 0 | 0 / 45 | 0 |
| 1024 | 1020 / 1020 | none | 0 | 447 / 0 | desktop + Email | all 0 | 0 / 45 | 0 |
| 1280 | 1276 / 1276 | none | 0 | 447 / 0 | desktop + Email | all 0 | 0 / 45 | 0 |

Main page shell check: 1 `<h1>`, `lang="en"`, title "Yanuar Arifin Ilham: Portfolio", no duplicate ids, 45 images with alt (0 empty, 0 missing, 0 broken), 105 interactive elements with 0 unnamed, all header hash targets exist, form labels: Name / Email / Subject (optional) / Message.

### C-2. Interaction click-through

| Flow | Result |
|---|---|
| Projects filter click (Data & BI) | 4 cards, "Showing 4 of 10 projects", `aria-selected` true, tabIndex 0, panel labelledby `projects-tab-data-bi`. |
| Projects keyboard (ArrowRight, End, Home) | Engineering (2 cards) -> Web, Mobile & IoT (4 cards) -> All (10 cards); focus and `aria-labelledby` follow. |
| Carousel | `1/5` -> `2/5` on Next; still `2/5` after 3.3s; arrows 44x44; image `1600x900`; 0 tiny dots; pause controls 0 (timer removed). |
| Carousel image error | Error dispatched -> image removed, "Preview image unavailable" shown; Next -> `2/5`, image restored, fallback cleared. |
| Skills tab click | "Software & Cloud", panel role tabpanel, `aria-labelledby="skills-tab-development"`, tab index 0 moved. |
| Skills keyboard ArrowDown | "Design & Systems", active `skills-tab-design`, `aria-labelledby` updated. |
| Gallery tabs | 3 buttons 44px tall; Videography: 8 cards, 8 YouTube links, play link 48x48, thumbnails `320x180`; Motion: 2 cards, 2 native links, no placeholder cards; `aria-pressed` switches correctly; Photography: 34 photo buttons with dimensions and alt. |
| Lightbox | Opens with `role="dialog"`, `aria-modal="true"`, `aria-label="Photograph 1 of 34"`, focus on Close, body overflow `hidden`; ArrowRight -> "Photograph 2 of 34", counter `2 / 34`; ArrowLeft -> 1; Tab trap wraps Close <-> Next; Escape and Close both restore focus to the opener thumbnail and body overflow `""`. |
| Contact empty submit | Three inline errors, `aria-invalid="true"`, `aria-describedby` -> error ids, focus moves to `#name`, status region empty. |
| Contact invalid email | "Enter a valid email address.", focus moves to `#email`, only email error remains. |
| Contact valid submit | Intercepted `window.open` called with `mailto:yanuararifinilham2019@gmail.com?subject=BI dashboard project&body=...`, target `_self`; status region shows honest draft message + fallback `mailto:` link; button stays "Open Email Draft"; errors cleared. |
| Mobile menu (360px) | Toggle 44x44 opens opaque menu panel (324px wide, 9 links), `aria-expanded="true"`; Escape closes and returns focus to toggle; clicking About closes the menu and scrolls to `#about` (top 0); animation completes to opacity 1 by ~240ms. |
| Resume CTA | Single PDF link, computed `bg #F3F4F6`, text `#080808`, no shadow, `download="Yanuar-Arifin-Ilham-CV.pdf"`; `/assets/resume.pdf` HTTP 200. |

### C-3. Reduced-motion verification

Tested in an isolated iframe with `window.matchMedia` overridden to report `prefers-reduced-motion: reduce` before app modules load:

- `matchMedia('(prefers-reduced-motion: reduce)').matches` = `true` in test page.
- Stats counters settled directly on `3.86 / 1940+ / 10+ / 3`; the normal-mode control iframe first observed intermediate values `3.83 / 1925+ / 10+ / 3` (still animating).
- Navbar About jump: target `1058`, `scrollY = 1058` within 150ms (instant, no smooth scroll).
- Resume CTA magnetic transform after synthetic mousemove: `none`.
- Built CSS contains `@media (prefers-reduced-motion: reduce){html{scroll-behavior:auto}.animate-shimmer{animation:none}}`.
- Source has no `animate-pulse`, no carousel interval, no pulse keyframes; shimmer, MagneticButton, AnimatedCounter and Navbar all gate on reduced motion.

### C-4. Build and static checks

- `npm run build`: success, `✓ built in 4.85s`; JS chunks emitted for Projects, Skills, Resume, Gallery, Contact, framer and react; CSS `index-D90HCoYo.css` 22.58 KB.
- Compiled CSS: `.text-base` exists only as `font-size:1rem;line-height:1.5rem` (color collision fixed); placeholder rule `::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}` and `placeholder:text-[#9CA3AF]` rule present; grid templates `260px 1fr`, `1fr 380px`, `1fr 1.2fr` emitted; reduced-motion block present; no `.glass`, `.grid-pattern`, `.section-subtitle`, `.text-gradient-*`, `.text-accent-blue` definitions; `backdrop-filter: blur` only on `.nav-pill`.
- Source greps: em dash 0; `outline-none` 0; dead class references 0; text-white/10-49 or placeholder-white 0; uppercase/tracking classes 1 (`.section-label` in `globals.css`); `fetchPriority` 0; `scripts/` = `convert-webp.mjs` only.

---

## D. Extra fix discovered during verification

- **Tailwind `base` color token collided with `.text-base` font-size utility.** The stale config generated `.text-base{color:#080808}` after the font-size rule, silently painting every element using `text-base` almost black on the dark canvas (21-22 contrast failures at 360-820px before the fix). The token was renamed to `canvas` in `tailwind.config.js`; after the fix the contrast audit reports 0 failures and `text-base` again resolves only to font-size.

## E. Remaining owner confirmations (not gate failures)

- Confirm the `Certifications: 3` stat and the project outcome numbers against the latest CV/transcripts before publishing (carried over from audit-002 notes; values were intentionally not changed).
- Fonts are still loaded from Fontshare/Google Fonts stylesheets; self-hosting or preloading is an optional performance improvement, not an R-40 failure.
- The Projects empty state is implemented but not reachable with the current data because every filter has projects. If a future filter can be empty, the state is ready.
- All changes remain uncommitted in the working tree. No commit was requested or made.
