---
name: Modern Academic
colors:
  surface: '#f8f9ff'
  surface-dim: '#cbdbf5'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e5eeff'
  surface-container-high: '#dce9ff'
  surface-container-highest: '#d3e4fe'
  on-surface: '#0b1c30'
  on-surface-variant: '#434655'
  inverse-surface: '#213145'
  inverse-on-surface: '#eaf1ff'
  outline: '#737686'
  outline-variant: '#c3c6d7'
  surface-tint: '#0053db'
  primary: '#004ac6'
  on-primary: '#ffffff'
  primary-container: '#2563eb'
  on-primary-container: '#eeefff'
  inverse-primary: '#b4c5ff'
  secondary: '#712ae2'
  on-secondary: '#ffffff'
  secondary-container: '#8a4cfc'
  on-secondary-container: '#fffbff'
  tertiary: '#4d556b'
  on-tertiary: '#ffffff'
  tertiary-container: '#656d84'
  on-tertiary-container: '#eef0ff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dbe1ff'
  primary-fixed-dim: '#b4c5ff'
  on-primary-fixed: '#00174b'
  on-primary-fixed-variant: '#003ea8'
  secondary-fixed: '#eaddff'
  secondary-fixed-dim: '#d2bbff'
  on-secondary-fixed: '#25005a'
  on-secondary-fixed-variant: '#5a00c6'
  tertiary-fixed: '#dae2fd'
  tertiary-fixed-dim: '#bec6e0'
  on-tertiary-fixed: '#131b2e'
  on-tertiary-fixed-variant: '#3f465c'
  background: '#f8f9ff'
  on-background: '#0b1c30'
  surface-variant: '#d3e4fe'
typography:
  display:
    fontFamily: Space Grotesk
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.03em
  display-mobile:
    fontFamily: Space Grotesk
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Space Grotesk
    fontSize: 26px
    fontWeight: '600'
    lineHeight: 34px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.015em
  headline-sm:
    fontFamily: Space Grotesk
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.01em
  title-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 24px
    letterSpacing: -0.005em
  title-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0em
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 26px
    letterSpacing: -0.005em
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 22px
    letterSpacing: 0em
  body-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 18px
    letterSpacing: 0.005em
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 14px
    letterSpacing: 0.03em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  space-2xs: 0.25rem
  space-xs: 0.5rem
  space-sm: 0.75rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2rem
  space-2xl: 3rem
  space-3xl: 4rem
  gutter-mobile: 1rem
  gutter-desktop: 1.5rem
  margin-mobile: 1rem
  margin-tablet: 2rem
  margin-desktop: 3rem
---

## Brand & Style

This design system embodies the rigor of higher academia combined with the agility of high-performance engineering. Built specifically for students tackling dense curricula across computing, electronics, mechanics, and structures, the interface balances intellectual gravitas with pristine technological clarity.

The visual direction draws from modern technical minimalism. It avoids distracting ornaments, academic clutter, and playful campus tropes, favoring instead structured editorial rhythm, generous breathing room, and precise geometric detailing. The resulting experience feels authoritative, elevated, and focused—instilling quiet confidence during intensive study, complex problem-solving, and conceptual synthesis.

## Colors

The palette operates under a high-clarity light mode default, maximizing legibility for prolonged technical reading and interactive modeling.

- **Background Surfaces:** Pure canvas `#FFFFFF` serves as the primary ground for elevated cards and modals, while `#FAFCFF` establishes a crystalline ambient canvas for page backdrops and split panels.
- **Primary Accent (`#2563EB` / `#1D4ED8`):** An electric computational blue that denotes primary affordances, active navigation states, and pivotal engineering actions.
- **Secondary Accent (`#7C3AED` / `#6D28D9`):** A disciplined violet applied to cross-disciplinary features, achievements, analytical tags, and curated laboratory modules.
- **Text & Structure:** `#0F172A` delivers uncompromising contrast for primary typography and architectural dividers, while `#64748B` isolates secondary metadata, parameter labels, and supplementary notations.
- **Borders & Dividers:** Precise `#E2E8F0` rules maintain structural integrity without visual noise.

## Typography

The typographic hierarchy relies on a dual-engine structure:

- **Space Grotesk** is reserved exclusively for the brand wordmark, page titles, and module section headings. Its mechanical proportions and technical quirks evoke precision drafting without sacrificing legibility.
- **Inter** handles all operational UI layers, prose descriptions, data tables, and interactive controls. It provides neutral, fatigue-free clarity across prolonged reading sessions.

Render numerical formulas, tabular statistics, and code snippets with font-feature settings enabled (`tnum`, `zero`) to maintain vertical alignment within engineering calculations.

## Layout & Spacing

The system enforces a 12-column responsive grid underpinned by an 8pt base spatial unit (with 4pt half-steps for micro-components).

- **Desktop (>= 1280px):** 12-column grid constrained to a maximum content width of 1440px. Gutters are fixed at `1.5rem` (`24px`) with dynamic page margins starting at `3rem` (`48px`). Split workspaces (e.g., theory reader alongside code/schematic viewer) split strictly across 6/6 or 5/7 column groups.
- **Tablet (768px – 1279px):** 8-column grid with `1.5rem` gutters and `2rem` outer padding. Side navigation collapses into an off-canvas rail or persistent icon-only dock.
- **Mobile (< 768px):** 4-column fluid layout with `1rem` gutters and `1rem` edge margins. Complex engineering panels convert to vertically stacked, collapsible accordions with sticky contextual action bars.

## Elevation & Depth

Spatial layering relies primarily on razor-sharp outlines combined with subtle ambient shadows, creating an orderly academic drafting table rather than artificial dramatic depth.

- **Base (Level 0):** Background field (`#FAFCFF`).
- **Surface (Level 1):** Content cards, table bodies, and resource containers set in `#FFFFFF` with a continuous `1px` stroke in `#E2E8F0`. Shadows are omitted or kept microscopic (`0 1px 2px rgba(15, 23, 42, 0.04)`).
- **Interactive Floating (Level 2):** Dropdown selectors, active hover states, and popovers maintain `#FFFFFF` fills, `#CBD5E1` borders, and an ambient lift: `0 4px 12px -2px rgba(15, 23, 42, 0.06), 0 2px 6px -1px rgba(15, 23, 42, 0.03)`.
- **Overlay (Level 3):** Modal dialogues, engineering calculation sheets, and command palettes feature `0 20px 25px -5px rgba(15, 23, 42, 0.08), 0 8px 10px -6px rgba(15, 23, 42, 0.03)` combined with a diffused `#0F172A` backdrop blur overlay at 20% opacity.

## Shapes

The design system adopts a restrained **Soft (`1`)** shape geometry. 

Elements employ consistent `4px` (`rounded`) and `8px` (`rounded-lg`) corner treatments. Fully circular or pill shapes are forbidden for primary UI cards and structural containers, as crisp rectangular bounds better reflect structural engineering precision. Status chips and mini-badges may employ rounded pills only to differentiate inline data attributes from clickable control tiles.

## Components

### Buttons
- **Primary:** Solid `#2563EB` background with `#FFFFFF` text, `4px` radius, medium weight. On hover: shifts to `#1D4ED8`. On focus: active double ring with 2px offset (`#FFFFFF` inner, `#2563EB` outer).
- **Secondary / Outline:** Background transparent, `1px` border in `#E2E8F0`, text `#0F172A`. Hover transitions background to `#F8FAFC` and border to `#CBD5E1`.
- **Specialty Engineering Action:** Secondary violet `#7C3AED` reserved for non-destructive, analytical runs (e.g., "Run Simulation", "Compile Architecture").

### Chips & Badges
- Used to label engineering disciplines (CS, EE, ME, CE) and course difficulty levels.
- Height of 24px, subtle tinted backgrounds (`#EFF6FF` for blue, `#F5F3FF` for violet), border-free or enclosed in `0.5px` tinted lines, using `label-sm` typography with uppercase discipline codes (e.g., `EE-201`).

### Form Controls & Inputs
- **Text Inputs & Selects:** Height 40px, `#FFFFFF` background, `1px` border in `#E2E8F0`, placeholder text in `#64748B`. Active focus switches border to `#2563EB` with a subtle 3px blue glow (`rgba(37, 99, 235, 0.12)`).
- **Checkboxes & Radios:** Rigid 16px geometry with `2px` corners for checkboxes and true circles for radios. Unchecked states use `#CBD5E1` strokes; checked states use solid `#2563EB` fills with sharp white interior check indicators.

### Cards & Panels
- Constructed using pure `#FFFFFF` background and a continuous `1px` border of `#E2E8F0`. 
- Padding scales from `16px` (mobile/compact) to `24px` (default). Header regions isolate technical metadata from body contents using an optional inner divider line (`#F1F5F9`).

### Domain-Specific Components
- **Formula Blocks:** Sandboxed mathematical containers featuring light neutral fills (`#F8FAFC`), subtle left-border accents in `#2563EB` (3px width), and monospace or LaTeX-typeset mathematical symbols.
- **Schematic & Code Viewers:** Unified split-screen viewports with persistent toolbars in `#0F172A` providing zoom, node inspection, and execution controls.