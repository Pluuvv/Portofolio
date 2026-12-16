# Design Direction: Yanuar Arifin Ilham Portfolio

Dial: ENERGY 2 / RHYTHM 2 / MOTION 2

## Identity & Audience
Technical and creative portfolio for Yanuar Arifin Ilham (Information Systems student at UPN Veteran Jakarta). Built for engineering hiring managers, data/BI leads, and freelance clients evaluating real shipped systems, analytical pipelines, and multimedia production work.

## Visual Language & Theme (R-21, R-29)
- **Theme:** Dark editorial canvas (`#080808`) chosen because data dashboards, technical screenshots, and photography read with clear contrast against a dark matte ground.
- **Core Neutrals:**
  - Base: `#080808`
  - Surface 1: `#111111`
  - Surface 2: `#181818`
  - Primary Text: `#F3F4F6` (18.20:1 on `#080808`)
  - Secondary Text: `#A1A1AA` (7.81:1 on `#080808`)
  - Muted / Meta Text: `#9CA3AF` (6.99:1 on `#181818`)
- **Single Accent:** Cobalt Blue (`#3B82F6` for borders/fills, `#60A5FA` for interactive text at 7.43:1+ contrast).
- **Surface Discipline:** Solid matte surfaces with `1px solid rgba(255,255,255,0.10)` borders. Frosted glass (`backdrop-filter`) is reserved solely for the floating scrolled Navbar (`R-10`).

## Typography (R-06)
- **Display:** `Satoshi` (tight editorial headlines with strong geometric weight contrast).
- **Body:** `DM Sans` (clean legibility for dense technical project summaries and metrics).

## Rhythm & Motion (R-05, R-19)
- **RHYTHM 2:** Sections alternate structure intentionally: split hero with bottom fact strip, horizontal metric divider bar, 2-column asymmetric About, vertical timeline Experience, filterable 2-column Projects showcase, sidebar-plus-panel Skills, split Resume with single action card, tabbed Gallery, and split Contact.
- **MOTION 2:** Entrance transitions and interactive hover/tab switches respect `MotionConfig reducedMotion="user"`. Zero infinite pulsing dots, zero perpetual scroll-bounce loops, and no blocking splash screen.
