---
name: "Uord Arena — Design System"
description: "High-contrast dark sports design system for Uord Fut & Uord Store, inspired by floodlit futsal courts, vibrant orange energy, and bold italic athletic typography."
---

## Overview

Uord Arena is an expressive, high-contrast dark-mode design system built for **Uord** — a community-driven futsal league (**Uord Fut**) and official sportswear & gear shop (**Uord Store**). The aesthetic channels the energy of a floodlit night court: deep asphalt blacks, electric orange accents, crisp white athletic typography set in bold italic condensed display type, subtle brush-stroke energy, and the Uord crown emblem.

- **Brand Personality:** Bold, energetic, community-first, athletic without feeling like a generic SaaS template.
- **Audience:** Weekly futsal regulars (mensalistas), first-time invited players looking for Saturday 08h–11h match details, and sportswear/equipment shoppers checking out with Pix or card.
- **Design Style:** High-Contrast / Bold Sports Editorial — layered night-court depth, crisp orange rim-highlights, and clear typographic hierarchy with generous breathing room.

## Colors

The palette anchors on deep night-court neutrals (`#0D0D11` to `#30303B`) paired with **Uord Orange** (`#FF6B00`) as the primary action color and **Crown Gold** (`#FFB800`) reserved for the crown mark, top-3 podium ranks, and championship highlights.

- **Surface & Depth:** Deep charcoal-black surfaces (`surface` -> `surface-container-low` -> `surface-container` -> `surface-container-high`) create layered elevation without pure `#000000` halation.
- **Contrast Rule:** On vibrant `#FF6B00` primary buttons, text uses `#0A0A0D` (`on-primary`) for a crisp >6:1 contrast ratio. On dark surfaces, interactive orange text links and badges use `#FF8C52` (`primary-text`) for high legibility.
- **Do's and Don'ts:**
  - **Do** pair every surface token with its matching `on-` foreground token.
  - **Do** use subtle orange border glows (`outline-accent`) sparingly on primary hero/featured cards so text remains effortless to read.
  - **Don't** place white text on `#FF6B00` buttons or use pure `#000000` as a page background.

```yaml
colors:
  primary: "#FF6B00"
  on-primary: "#0A0A0D"
  primary-hover: "#FF8524"
  primary-text: "#FF8C52"
  primary-container: "#351000"
  on-primary-container: "#FFDBCC"
  accent: "#FFB800"
  on-accent: "#0A0A0D"
  secondary: "#E4E1E7"
  on-secondary: "#141419"
  surface: "#0D0D11"
  surface-dim: "#08080B"
  surface-container-low: "#141419"
  surface-container: "#1B1B22"
  surface-container-high: "#24242D"
  surface-container-highest: "#30303B"
  on-surface: "#F5F4F8"
  on-surface-variant: "#B8B5C0"
  outline: "#787680"
  outline-variant: "#30303B"
  outline-accent: "#FF6B00"
  success: "#22C55E"
  on-success: "#052E16"
  error: "#FF5449"
  on-error: "#2A2A2A"
  scrim: "#000000"
```

## Typography

**Barlow Condensed** drives all display and section headlines in bold/extrabold italic uppercase to capture sports-poster momentum. **Commissioner** handles all UI controls, navigation, and body copy with high legibility. **Red Hat Mono** formats tabular numbers, match times, ranking stats, and prices (`R$ 00,00`).

Every display and headline level above `32px` includes a `-mobile` token for compact viewports.

```yaml
typography:
  display-xl:
    fontFamily: "Barlow Condensed"
    fontSize: 72px
    fontWeight: 800
    lineHeight: 74px
    letterSpacing: -1px
  display-xl-mobile:
    fontFamily: "Barlow Condensed"
    fontSize: 32px
    fontWeight: 800
    lineHeight: 36px
    letterSpacing: -0.5px
  display-lg:
    fontFamily: "Barlow Condensed"
    fontSize: 52px
    fontWeight: 800
    lineHeight: 56px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Barlow Condensed"
    fontSize: 30px
    fontWeight: 800
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Barlow Condensed"
    fontSize: 36px
    fontWeight: 800
    lineHeight: 40px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Barlow Condensed"
    fontSize: 26px
    fontWeight: 800
    lineHeight: 30px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Barlow Condensed"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Commissioner"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Commissioner"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Commissioner"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Commissioner"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 23px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Commissioner"
    fontSize: 14px
    fontWeight: 700
    lineHeight: 20px
    letterSpacing: 0.4px
  label-sm:
    fontFamily: "Commissioner"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.5px
  mono-md:
    fontFamily: "Red Hat Mono"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "Red Hat Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

Desktop targets a `1440px` canvas with a `1280px` max-width content container (`px-gutter-lg` on mobile, `px-gutter-xl` on desktop) and a 12-column responsive grid. Multi-column desktop sections collapse cleanly to a single column on mobile (`< 768px`), and the top navigation collapses into a hamburger drawer button on mobile.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section-lg: 80px
```

## Elevation & Depth

Depth comes from **tonal surface stepping** (`surface` -> `surface-container-low` -> `surface-container` -> `surface-container-high`), crisp `1px` structural borders (`outline-variant`), and restrained orange floodlight rim-glows on hero focal cards. Text always sits over solid surfaces or dark scrims—never raw glowing backgrounds that reduce readability.

## Shapes

Sharp athletic geometry with confident `8px`–`16px` corners on cards and `8px` (`DEFAULT`) on primary CTA buttons so they feel engineered and sporty rather than bubbly. Badges and status pills use `full`.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Fast, decisive sports feedback: hover and focus transitions land in `150ms` using `transform`, `opacity`, and color changes only. Respect `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone:** Direct, welcoming, energetic Brazilian Portuguese ("Mais que futsal, uma comunidade!", "Confirmar presença", "Quero ser mensalista").
- **Action Labels:** Clear verbs naming the exact outcome ("Confirmar presença", "Ver a loja", "Adicionar ao carrinho", "Entrar").
- **Numbers & Prices:** Tabular numerals (`tabular-nums`) for all scores, dates, times (`08h às 11h`), and placeholder prices (`R$ 00,00`). Never invent fake prices or testimonials.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Table** → `@components/table.html` — `table-standard`, `table-interactive`, `table-selectable`
