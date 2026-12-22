---
name: typeui-design-system
description: Warm Architectural design system for Serene Stays hotel UI. Use for all visual tokens, components, spacing, typography, colors, and interaction patterns. Always pair with typeui-fundamentals.
license: MIT
metadata:
  author: typeui.sh
  slug: warm-architectural
---

# Serene Stays Design System — Agent Instructions

Active design system for this project. Treat every token and component rule as binding.

## Load order

1. Read `typeui-fundamentals` skill files first (accessibility, spacing, typography, ui, ux).
2. Apply this design system for all concrete visual values.
3. Follow `serene-stays-hotel` skill for page structure and content tone.

## Color tokens

Semantic tokens live in `apps/web/app/globals.css`. Use the Tailwind utilities (`bg-bg`,
`bg-surface`, `bg-raised`, `bg-surface-dark`, `text-ink`, `border-line`, `bg-brand`,
`text-brand-text`), never raw hex in components.

| Token             | CSS variable          | Hex       | Usage                                     |
| ----------------- | --------------------- | --------- | ----------------------------------------- |
| Canvas (default)  | `--bg`                | `#F0EFEF` | Default app background, curved notch fill |
| Surface           | `--surface`           | `#F6F6F6` | Soft panels, cards, subtle light bands    |
| Surface raised    | `--surface-raised`    | `#FFFFFF` | Inputs, popovers, lifted cards            |
| Surface dark      | `--surface-dark`      | `#252525` | Inner header rail, dark bands             |
| Surface dark deep | `--surface-dark-deep` | `#1E1E1E` | Footer depth step                         |
| Brand             | `--brand`             | `#C49C74` | Primary CTA fill, icons, dark-band text   |
| Brand deep        | `--brand-deep`        | `#B0885E` | Hover / pressed brand                     |
| Brand soft        | `--brand-soft`        | `#EFE8E0` | Warm highlight blocks, placeholders       |
| Brand text        | `--brand-text`        | `#885B2D` | Accessible links/prices on light bg       |
| Ink               | `--ink`               | `#252525` | Headings, body copy, text on brand        |
| Ink muted         | `--ink-muted`         | `#66605A` | Secondary copy, labels on light bg        |
| Ink on dark       | `--ink-on-dark`       | `#F6F6F6` | Primary text on `#252525`                 |
| Ink muted on dark | `--ink-muted-on-dark` | `#C9BEB3` | Secondary copy on `#252525`               |
| Line              | `--line`              | `#CCCCCC` | Hairlines, borders, inactive dots         |
| Line strong       | `--line-strong`       | `#C9BEB3` | Hover borders, warm rules, arrow buttons  |

Status tokens: `--success`, `--warning`, `--danger`, `--info`, each with a `*-tint` background.
Primary buttons are `text-ink` on `bg-brand` (~6.1:1, WCAG AA compliant). Never put white text on `bg-brand`.

## Typography

- **Display + UI:** Instrument Sans 400/500/600 (self-hosted, `public/fonts`).
- **Headings:** tight tracking (`-0.02em` to `-0.038em`), semibold; two-tone section headings
  (`text-ink` + `text-muted`) work well for editorial rhythm.
- **Numbers:** use `.tabular`.

## Spacing and shape

- **Grid:** 4/8px baseline with compact density.
- **Section padding:** `py-12 md:py-16 lg:py-20`; container gutters `px-4 sm:px-6 lg:px-10`.
- **Border radius:** `16px` cards, `10px` buttons/inputs/selects, `9999px` pills/badges/arrows/dots.
- **Shadows:** `--shadow-soft` resting, `--shadow-lift` hover.

## Navigation & Footer

- **Single unified curved header:** `apps/web/components/sections/navbar.tsx` (60px desktop / 56px mobile).
  Transparent overlay on `/` hero; compact `#252525` rail on scrolled `/` and all inner pages;
  curved `#F0EFEF` center notch built with fixed-aspect SVG ears on `lg+`; focus-trapped `MobileSheet`
  below `lg`. Never add a second header inside pages.
- **Single unified dark footer:** `apps/web/components/sections/footer.tsx` across all guest routes
  including `/`.

## Anti-patterns

- Never add a duplicate header or inline page footer on `/`
- Never use white text on `#C49C74` or `#C49C74` text on `#F0EFEF` / `#F6F6F6` (use `--brand-text`)
- Never write unlayered global CSS that overrides Tailwind v4 utilities
- Never use raw hardcoded legacy hexes (`#f4f1eb`, `#caa37a`, `#17211f`, `#242321`)
- Keep mobile inputs readable (`text-base sm:text-sm`) with `min-h-11` touch targets

## Implementation in this repo

- Tokens live in `apps/web/app/globals.css` (`:root` + `@theme inline`)
- Brand rationale: `apps/web/BRAND.md`
- Shared primitives in `apps/web/components/ui/`
- Marketing sections in `apps/web/components/sections/`
- Cross-persona shells in `apps/web/components/shared/`
