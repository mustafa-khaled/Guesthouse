# Serene Stays — Brand & Design System

Source of truth: `apps/web/app/globals.css`. This page documents the rationale and rules.

## Position

A warm architectural hospitality retreat. Crisp, spacious where it counts, compact on mobile, and
immediately navigable. High-contrast `#252525` bands frame light `#F0EFEF` discovery surfaces, with
warm camel (`#C49C74`) reserved for primary actions and key highlights.

## Palette

| Token               | CSS variable          | Hex       | Role                                      |
| ------------------- | --------------------- | --------- | ----------------------------------------- |
| Canvas (default bg) | `--bg`                | `#F0EFEF` | Default app background, curved notch fill |
| Surface             | `--surface`           | `#F6F6F6` | Soft panels, cards, subtle light bands    |
| Surface raised      | `--surface-raised`    | `#FFFFFF` | Inputs, popovers, elevated cards          |
| Surface dark        | `--surface-dark`      | `#252525` | Inner header rail, dark editorial bands   |
| Surface dark deep   | `--surface-dark-deep` | `#1E1E1E` | Footer base for subtle depth step         |
| Brand               | `--brand`             | `#C49C74` | Primary CTA fill, icons, dark-band text   |
| Brand deep          | `--brand-deep`        | `#B0885E` | Hover / pressed brand                     |
| Brand soft          | `--brand-soft`        | `#EFE8E0` | Warm highlight blocks, placeholders       |
| Brand text          | `--brand-text`        | `#885B2D` | Accessible brand text/links on light bg   |
| Ink                 | `--ink`               | `#252525` | Headings, body copy, text on `--brand`    |
| Ink muted           | `--ink-muted`         | `#66605A` | Secondary copy, captions on light bg      |
| Ink on dark         | `--ink-on-dark`       | `#F6F6F6` | Headings and copy on `#252525`            |
| Ink muted on dark   | `--ink-muted-on-dark` | `#C9BEB3` | Secondary copy on `#252525`               |
| Line                | `--line`              | `#CCCCCC` | Hairlines, borders, inactive dots         |
| Line strong         | `--line-strong`       | `#C9BEB3` | Hover borders, warm rules, arrow buttons  |

### Accessibility rules

- Primary button text is always `#252525` on `#C49C74` (**6.10:1**, WCAG AA). Never use white text
  on `#C49C74` (2.51:1).
- On light backgrounds (`#F0EFEF`, `#F6F6F6`, `#FFFFFF`), use `--brand-text` (`#885B2D`, **5.11:1**)
  for prices, eyebrows, and links — reserve `--brand` (`#C49C74`) for fills, icons, borders, and
  text on `#252525` dark bands (**6.10:1**).

## Typography

- **Primary (display + UI):** Instrument Sans 400/500/600 (self-hosted in `public/fonts`).
- Headings use tight tracking (`-0.02em` to `-0.038em`) and optional two-tone hierarchy
  (`text-ink` lead word + `text-muted` trailing phrase).
- Numbers use `.tabular` for aligned prices, ratings, and dates.

## Shape, spacing, depth

- **Canvas:** `#F0EFEF` everywhere by default.
- **Border radius:** `16px` cards, `10px` buttons/inputs/selects, `8px` compact controls,
  `9999px` pill CTAs, badges, rating tags, carousel arrows, and dots.
- **Spacing:** Compact rhythm — `py-12 md:py-16 lg:py-20` sections; `px-4 sm:px-6 lg:px-10` gutters;
  `min-h-11` (44px) controls with `text-base sm:text-sm` inputs to prevent iOS Safari zoom.
- **Shadows:** `--shadow-soft` for resting cards, `--shadow-lift` on hover, subtle drop shadow
  under the curved header notch.

## Signature chrome

- **Single unified curved-notch header** (`components/sections/navbar.tsx`): 60px desktop / 56px
  mobile. Transparent overlay with top scrim on `/` hero, compact `#252525` rail on scrolled `/` and
  every inner page — always carrying the exact non-distorting `#F0EFEF` curved center notch on `lg+`
  and opening the accessible focus-trapped `MobileSheet` below `lg`.
- **Unified dark footer** (`components/sections/footer.tsx`): `#1E1E1E`/`#252525` band with brand
  CTA, underline newsletter input + `#C49C74` arrow button, `#C49C74` column titles, and Lucide
  icons.
