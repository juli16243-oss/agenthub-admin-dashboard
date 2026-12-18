---
name: "AgentHub Enterprise"
description: "A crisp, high-trust enterprise SaaS design system pairing a deep navy navigation anchor with clean light/dark content surfaces and electric blue accents."
---

## Overview

AgentHub is an enterprise AI Agent Rental Platform administration console built for operations leads, security reviewers, and platform administrators. The interface balances authoritative control with high-density scannability: a persistent deep navy sidebar grounds navigation, while clean white and soft neutral content surfaces keep tables, agent telemetry, and system prompts effortless to read.

- **Style:** Corporate / Modern — crisp borders, subtle ambient elevation, and disciplined tabular typography.
- **Audience:** Platform administrators managing AI agent fleets, tenant subscriptions, reusable skills, rental contracts, and runtime error logs.
- **Theme Polarity:** Light mode by default with full dark mode support toggled from the top bar.

## Colors

The palette anchors on a deep navy navigation rail (`sidebar`) paired with electric blue interactive accents (`primary` and `primary-container`). Content surfaces step cleanly from pure white cards (`surface-container-lowest`) against a soft cool-gray canvas (`surface-container-low`) in light mode, and deep slate-navy neutrals (`#11131B`–`#282A32`) in dark mode. Semantic status colors (`success`, `warning`, `error`) are reserved strictly for operational states, subscription tiers, and log severities.

```yaml
colors:
  sidebar: "#0F172A"
  on-sidebar: "#F8FAFC"
  sidebar-muted: "#94A3B8"
  sidebar-active: "#1E293B"
  accent: "#2563EB"
  success: "#15803D"
  on-success: "#FFFFFF"
  success-container: "#DCFCE7"
  on-success-container: "#14532D"
  warning: "#B45309"
  on-warning: "#FFFFFF"
  warning-container: "#FEF3C7"
  on-warning-container: "#78350F"
  light:
    primary: "#004AC6"
    on-primary: "#FFFFFF"
    primary-container: "#2563EB"
    on-primary-container: "#EEEFFF"
    secondary: "#495C95"
    on-secondary: "#FFFFFF"
    secondary-container: "#DBE1FF"
    on-secondary-container: "#182D63"
    tertiary: "#943700"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#FFEDE6"
    on-tertiary-container: "#581E00"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#F8FAFC"
    on-background: "#191B23"
    surface: "#F8FAFC"
    surface-dim: "#E2E8F0"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F1F5F9"
    surface-container: "#E2E8F0"
    surface-container-high: "#CBD5E1"
    surface-container-highest: "#94A3B8"
    on-surface: "#191B23"
    surface-variant: "#E2E8F0"
    on-surface-variant: "#475569"
    outline: "#64748B"
    outline-variant: "#CBD5E1"
    inverse-surface: "#1E293B"
    inverse-on-surface: "#F8FAFC"
    inverse-primary: "#B4C5FF"
  dark:
    primary: "#B4C5FF"
    on-primary: "#002A78"
    primary-container: "#2563EB"
    on-primary-container: "#EEEFFF"
    secondary: "#B4C5FF"
    on-secondary: "#182D63"
    secondary-container: "#33467E"
    on-secondary-container: "#DBE1FF"
    tertiary: "#FFB596"
    on-tertiary: "#581E00"
    tertiary-container: "#7D2D00"
    on-tertiary-container: "#FFEDE6"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#11131B"
    on-background: "#E1E2ED"
    surface: "#11131B"
    surface-dim: "#0C0E16"
    surface-bright: "#373942"
    surface-container-lowest: "#191B23"
    surface-container-low: "#1D1F27"
    surface-container: "#282A32"
    surface-container-high: "#32343D"
    surface-container-highest: "#434655"
    on-surface: "#E1E2ED"
    surface-variant: "#282A32"
    on-surface-variant: "#C3C6D7"
    outline: "#8D90A0"
    outline-variant: "#32343D"
    inverse-surface: "#E1E2ED"
    inverse-on-surface: "#191B23"
    inverse-primary: "#0053DB"
```

## Typography

**Wix Madefor Display** brings geometric clarity to page titles, KPI figures, and section headers. **Radio Canada Big** handles all operational tables, forms, navigation items, and body copy with open counters and high legibility. **Spline Sans Mono** renders timestamps, agent IDs, contract codes, and editable system prompts. All numeric KPIs, currency amounts, and table timestamps use `tabular-nums`.

```yaml
typography:
  display-md:
    fontFamily: "Wix Madefor Display"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.75px
  display-md-mobile:
    fontFamily: "Wix Madefor Display"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Wix Madefor Display"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.35px
  headline-md:
    fontFamily: "Wix Madefor Display"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.2px
  title-md:
    fontFamily: "Radio Canada Big"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Radio Canada Big"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Radio Canada Big"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Radio Canada Big"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Radio Canada Big"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.25px
  label-sm:
    fontFamily: "Radio Canada Big"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.4px
  mono-sm:
    fontFamily: "Spline Sans Mono"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

A persistent `256px` (`w-64`) deep navy sidebar sits on the left on desktop (`lg:`), collapsing behind a slide-out drawer toggle on tablet and mobile viewports. A `64px` (`h-16`) sticky top bar displays the active view title, theme toggle, and administrator profile. The main content area uses a fluid 12-column CSS Grid with `24px` gutters and `24px`–`32px` page padding on a strict `4px` base spacing step.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 40px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on tonal surface stepping (`surface` canvas → `surface-container-lowest` elevated cards) paired with crisp `1px` hairline borders (`outline-variant`) and subtle, diffused ambient shadows (`shadow-sm` for cards, `shadow-xl` for modals and dropdown menus). Avoid heavy drop shadows or glassmorphism blurs.

## Shapes

Cards, tables, and modals use a clean `12px` (`rounded-md`) radius; interactive buttons, inputs, and dropdown menu items use `8px` (`rounded`); status badges and user avatars use `9999px` (`rounded-full`).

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

Interactions are crisp and immediate. Hover and focus transitions complete in `100ms`, while modals and confirmation dialogs enter over `200ms` with a decelerating curve. Only `transform`, `opacity`, and color properties animate.

```yaml
motion:
  state-change:
    duration: 100ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone:** Direct, operational, and calm. No marketing fluff or buzzwords.
- **Capitalisation:** Sentence case for headings, labels, and table headers; Title Case only for proper product or agent names.
- **Action Labels:** Specific verb-object phrases (`Edit System Prompt`, `Suspend Agent`, `Resolve Error`, `Export Audit Log`).
- **Numbers & Timestamps:** Use `tabular-nums` for all metrics, currency (`$1,240.00`), usage counts, and ISO-style timestamps (`2026-12-15 14:22 UTC`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Modal** → `@components/modal.html` — `modal-standard`, `modal-alert`, `modal-drawer`
- **Table** → `@components/table.html` — `table-standard`, `table-interactive`, `table-selectable`
