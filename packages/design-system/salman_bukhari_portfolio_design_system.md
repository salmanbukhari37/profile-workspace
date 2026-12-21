---
name: "Salman Bukhari Portfolio"
description: "Warm editorial portfolio design system balancing crisp white cards, parchment surfaces, and rich ochre accents for a senior full-stack engineer."
---

## Overview

A warm, editorial personal portfolio system designed for a senior full-stack software engineer. The aesthetic pairs a calm parchment canvas and crisp white content cards with rich ochre-amber accents and deep charcoal ink. The layout prioritizes scannable hierarchy, generous whitespace, and clear conversion paths for freelance and contract inquiries.

## Colors

The palette is anchored in warm parchment neutrals and a deep ochre primary that adapts across light and dark modes while preserving WCAG AA contrast.

- **Primary:** Deep ochre (`#82510F` in light mode) reserved for primary calls to action, active accents, and key highlights.
- **Surfaces:** Warm off-white parchment (`#FFF8F4`) as the page ground with pure white (`#FFFFFF`) elevated cards and soft cream (`#FEF1E9`) for subtle active states.
- **Status:** A dedicated `status-success` token (`#15803D`) communicates live freelance availability.

```yaml
colors:
  status-success: "#15803D"
  light:
    primary: "#82510F"
    on-primary: "#FFFFFF"
    primary-container: "#9F6927"
    on-primary-container: "#FFFBFF"
    secondary: "#74593C"
    on-secondary: "#FFFFFF"
    secondary-container: "#FFD9B5"
    on-secondary-container: "#795D40"
    tertiary: "#0E6384"
    on-tertiary: "#FFFFFF"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    background: "#FFF8F4"
    on-background: "#201B15"
    surface: "#FFF8F4"
    surface-dim: "#E3D8CF"
    surface-bright: "#FFF8F4"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#FEF1E9"
    surface-container: "#F8ECE3"
    surface-container-high: "#F2E6DD"
    surface-container-highest: "#ECE0D8"
    on-surface: "#201B15"
    surface-variant: "#F2DFCF"
    on-surface-variant: "#514539"
    outline: "#837467"
    outline-variant: "#D5C3B4"
    inverse-surface: "#362F2A"
    inverse-on-surface: "#FBEFE6"
  dark:
    primary: "#FCB970"
    on-primary: "#482900"
    primary-container: "#BF8541"
    on-primary-container: "#311A00"
    secondary: "#E4C09D"
    on-secondary: "#422C13"
    secondary-container: "#5B4227"
    on-secondary-container: "#D1AF8D"
    tertiary: "#8CCFF4"
    on-tertiary: "#003549"
    error: "#FFB4AB"
    on-error: "#690005"
    background: "#17120E"
    on-background: "#ECE0D8"
    surface: "#17120E"
    surface-dim: "#17120E"
    surface-bright: "#3F3832"
    surface-container-lowest: "#120D09"
    surface-container-low: "#201B15"
    surface-container: "#241F19"
    surface-container-high: "#2F2923"
    surface-container-highest: "#3A342E"
    on-surface: "#ECE0D8"
    surface-variant: "#514539"
    on-surface-variant: "#D5C3B4"
    outline: "#9E8E80"
    outline-variant: "#514539"
    inverse-surface: "#ECE0D8"
    inverse-on-surface: "#362F2A"
```

## Typography

**Crimson Pro** brings editorial authority to section headings and display numerals, paired with **Merriweather Sans** for crisp, legible body copy and **Spline Sans Mono** for dates, badges, and technical metadata.

```yaml
typography:
  display-lg:
    fontFamily: "Crimson Pro"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Crimson Pro"
    fontSize: 30px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Crimson Pro"
    fontSize: 30px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Crimson Pro"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.2px
  title-lg:
    fontFamily: "Merriweather Sans"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "Merriweather Sans"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Merriweather Sans"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Merriweather Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Merriweather Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Merriweather Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Spline Sans Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.6px
```

## Layout & Spacing

Desktop uses a fixed 300px left profile rail paired with a fluid main content column constrained to a comfortable reading width (`max-w-3xl`), built on a strict 4px/8px spacing rhythm. Mobile collapses the sidebar into a compact top profile header with a horizontal navigation strip.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 32px
```

## Elevation & Depth

Hierarchy relies on tonal contrast and subtle hairline borders (`outline-variant` at low opacity) rather than heavy drop shadows. Elevated cards sit on `surface-container-lowest` (`#FFFFFF`) over the warm `surface` (`#FFF8F4`) ground with a whisper-soft ambient shadow.

## Shapes

Cards use generous rounded corners (`16px`), interactive buttons and navigation pills use `12px` or pill (`9999px`) radii, and small icon buttons use `10px`.

```yaml
rounded:
  sm: 6px
  DEFAULT: 10px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Transitions are crisp and understated—150ms ease-out for hover states on links, buttons, and service rows. Nothing loops or animates layout properties.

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

Copy is direct, confident, and plain-spoken—written in first person for founders, CTOs, and agencies. Headings use title case; buttons use clear action verbs ("Email about your project", "Message on WhatsApp"); dates use `Mon YYYY – Mon YYYY` format.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **List** → `@components/list.html` — `list-single`, `list-two-line`, `list-leading-icon`, `list-trailing-action`, `list-interactive`, `list-interactive-2`
