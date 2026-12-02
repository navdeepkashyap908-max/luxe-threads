---
name: "LUXE THREADS — Editorial Luxury"
description: "Minimalist, high-fashion editorial design system for LUXE THREADS, pairing Playfair Display serif headlines with Raleway body copy on warm ivory and deep black surfaces."
---

## Overview

LUXE THREADS embodies quiet luxury, architectural minimalism, and timeless Indian and international craftsmanship. Every surface is designed to let editorial fashion photography breathe, framed by generous off-white whitespace, warm ivory tonal containers, crisp 1px soft-beige borders, and restrained champagne-gold accents.

- **Brand Personality:** Refined, understated, confident, editorial, modern.
- **Target Audience:** Discerning Men, Women, and Parents shopping for luxury apparel in India (INR ₹).
- **Design Style:** Editorial Minimalism — flat tonal surfaces, sharp architectural geometry, generous negative space, and high-contrast serif/sans typography. No cheap gradients, no glassmorphism, no visual clutter.

## Colors

The palette preserves the exact LUXE THREADS brand colors: Deep Black (`#111111`), Warm Ivory (`#F8F5EF`), Off-White (`#FAF9F6`), Champagne Gold (`#C6A76B`), Charcoal (`#242424`), and Soft Beige (`#E8E2D8`). Companion neutral tones are derived for accessible text hierarchy and subtle surface separation.

- **Deep Black (`#111111`) / Primary:** Anchors primary CTAs, editorial dark bands, and high-contrast headers.
- **Off-White (`#FAF9F6`) / Surface:** The primary canvas background, creating an airy gallery feel.
- **Warm Ivory (`#F8F5EF`) / Secondary:** Used for product cards, editorial callout panels, and footer surfaces.
- **Champagne Gold (`#C6A76B`) / Accent:** Reserved sparingly for VIP badges, active indicators, star ratings, and subtle luxury details.
- **Charcoal (`#242424`) / On-Surface:** Primary body copy and product titles, softer than pure black for comfortable reading.
- **Soft Beige (`#E8E2D8`) / Outline:** Hairline 1px borders and structural dividers.

```yaml
colors:
  deep-black: "#111111"
  warm-ivory: "#F8F5EF"
  off-white: "#FAF9F6"
  champagne-gold: "#C6A76B"
  charcoal: "#242424"
  soft-beige: "#E8E2D8"
  primary: "#111111"
  on-primary: "#FAF9F6"
  secondary: "#F8F5EF"
  on-secondary: "#242424"
  accent: "#C6A76B"
  on-accent: "#111111"
  surface: "#FAF9F6"
  on-surface: "#242424"
  surface-container: "#F8F5EF"
  on-surface-container: "#242424"
  surface-container-high: "#F3F0EA"
  on-surface-variant: "#5F5E5A"
  outline: "#E8E2D8"
  outline-strong: "#C9C6C1"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
  success: "#2D5A3C"
  on-success: "#FFFFFF"
```

## Typography

A classic Didone editorial pairing: **Playfair Display** brings haute-couture authority to hero headlines and collection titles, while **Raleway** delivers crisp geometric clarity for navigation, product metadata, and body copy. **Spline Sans Mono** is reserved for SKU codes, order IDs, and tabular pricing figures.

```yaml
typography:
  display-lg:
    fontFamily: "Playfair Display"
    fontSize: 56px
    fontWeight: 500
    lineHeight: 64px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Playfair Display"
    fontSize: 32px
    fontWeight: 500
    lineHeight: 38px
    letterSpacing: -0.25px
  display-md:
    fontFamily: "Playfair Display"
    fontSize: 42px
    fontWeight: 500
    lineHeight: 50px
    letterSpacing: -0.25px
  display-md-mobile:
    fontFamily: "Playfair Display"
    fontSize: 28px
    fontWeight: 500
    lineHeight: 34px
    letterSpacing: 0px
  headline-lg:
    fontFamily: "Playfair Display"
    fontSize: 34px
    fontWeight: 500
    lineHeight: 42px
    letterSpacing: -0.2px
  headline-lg-mobile:
    fontFamily: "Playfair Display"
    fontSize: 24px
    fontWeight: 500
    lineHeight: 30px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Playfair Display"
    fontSize: 26px
    fontWeight: 500
    lineHeight: 34px
    letterSpacing: 0px
  headline-sm:
    fontFamily: "Playfair Display"
    fontSize: 20px
    fontWeight: 500
    lineHeight: 28px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Raleway"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0.2px
  title-md:
    fontFamily: "Raleway"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0.2px
  body-lg:
    fontFamily: "Raleway"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0.1px
  body-md:
    fontFamily: "Raleway"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0.1px
  body-sm:
    fontFamily: "Raleway"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0.2px
  label-lg:
    fontFamily: "Raleway"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 1.2px
  label-md:
    fontFamily: "Raleway"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.8px
  label-sm:
    fontFamily: "Raleway"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.6px
  mono-md:
    fontFamily: "Spline Sans Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "Spline Sans Mono"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

The desktop storefront uses a **12-column Fixed-Max-Width Grid** (`max-w-[1400px]` with `48px` outer page margins and `24px` column gutters). Mobile (`390px`) uses a **Fluid Grid** with `16px` horizontal margins and `12px` gutters. Sections are separated by generous vertical breathing room (`64px`–`80px` on desktop, `40px` on mobile) on a strict 4px/8px base rhythm.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 48px
```

## Elevation & Depth

Hierarchy is established through **Tonal Layering** and **Low-Contrast Outlines** rather than drop shadows.
- Primary canvas is `surface` (`#FAF9F6`).
- Cards, image frames, and editorial panels sit on `surface-container` (`#F8F5EF`) with a 1px `outline` (`#E8E2D8`) hairline border.
- Interactive overlays (search dropdowns, quick-view modals) use `surface` with a 1px `outline-strong` border and subtle ambient shadow (`0 12px 32px rgba(17, 17, 17, 0.08)`).
- Never use drop shadows on product cards or navigation bars, and never use gradients or backdrop-blur.

## Shapes

LUXE THREADS uses **crisp architectural corners** that evoke tailored garments and editorial print. Buttons, inputs, and product cards use `0px` (`none`) or `2px` (`sm`) radii; circular `full` (`9999px`) is reserved strictly for color swatches, icon badges, and pagination dots.

```yaml
rounded:
  none: 0px
  sm: 2px
  DEFAULT: 2px
  md: 4px
  lg: 6px
  full: 9999px
```

## Motion & Micro-interaction

Motion is poised, unhurried, and tactile—like heavy silk draping. Product imagery scales gently (`scale(1.03)`) over `300ms` on hover while buttons transition color crisply in `150ms`. Nothing bounces, loops, or animates layout properties.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  image-zoom:
    duration: 350ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of Voice:** Poised, sensory, assured. Focus on fabric provenance, drape, and craftsmanship ("Handwoven Mulberry Silk", "Tailored Italian Wool") rather than hype ("Hurry! Best Deal!").
- **Capitalisation:** Editorial Title Case for major collection headings; uppercase with wide tracking (`label-lg`) for category eyebrows, navigation links, and primary CTAs; Sentence case for descriptions.
- **Currency & Numbers:** All prices in Indian Rupees (`₹`) formatted with Indian numbering commas (`₹12,950`, `₹4,490`) and `tabular-nums`.
- **Actions:** Verb-led luxury CTAs (`Shop Men`, `Explore Collection`, `Add to Bag`, `Save to Wishlist`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
