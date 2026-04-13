# Design System — Todo App

## Product Context
- **What this is:** A drag-and-drop todo list app with polished interactions
- **Who it's for:** Builders testing the gstack workflow
- **Space/industry:** Productivity / task management
- **Project type:** Web app (single-page)
- **Inspiration:** Airbnb's design system (warm minimal, generous spacing, coral accent)

## Aesthetic Direction
- **Direction:** Warm Minimal
- **Decoration level:** Intentional (soft shadows for depth, no gradients or patterns)
- **Mood:** Premium and trustworthy without being corporate. A boutique hotel lobby, not a bank. Warmth comes from color temperature and generous whitespace.

## Typography
- **Display/Hero:** Plus Jakarta Sans 700 — geometric warmth, closest free match to Airbnb Cereal
- **Body:** Plus Jakarta Sans 400/500 — unified stack, one family everywhere
- **UI/Labels:** Plus Jakarta Sans 500
- **Data/Tables:** Plus Jakarta Sans with font-variant-numeric: tabular-nums
- **Loading:** Google Fonts `https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap`
- **Scale:**
  - 3xl: 32px (page title)
  - 2xl: 26px
  - xl: 22px (section heading)
  - lg: 18px
  - base: 16px (body, todo text)
  - sm: 14px (secondary text, labels)
  - xs: 12px (captions)

## Color
- **Approach:** Restrained with one warm accent
- **Primary accent:** #FF385C (Rausch Coral) — CTAs, active checkbox, focus rings
- **Primary hover:** #E0314F
- **Background:** #FFFFFF (light) / #1A1A1A (dark)
- **Surface:** #F7F7F7 (light) / #222222 (dark) — cards, input backgrounds
- **Text primary:** #222222 (light) / #F7F7F7 (dark)
- **Text secondary:** #717171 (light) / #B0B0B0 (dark)
- **Text disabled:** #B0B0B0 (light) / #484848 (dark)
- **Border:** #DDDDDD (light) / #333333 (dark)
- **Semantic:** success #008A05, warning #E07912, error #C13515, info #428BFF
- **Dark mode:** Reduce surface lightness, keep accent at full saturation

## Spacing
- **Base unit:** 8px
- **Density:** Spacious (Airbnb-level breathing room)
- **Scale:** 2xs(2px) xs(4px) sm(8px) md(16px) lg(24px) xl(32px) 2xl(48px) 3xl(64px)
- **Todo item padding:** 16px
- **Gap between items:** 12px
- **Section margins:** 32px
- **Page padding:** 24px (mobile) / 48px (desktop)

## Layout
- **Approach:** Grid-disciplined, comfortable density
- **Max content width:** 540px (todo list) centered
- **Border radius:**
  - Cards/containers: 12px (Airbnb's signature large radius)
  - Inputs/buttons: 8px
  - Pills/tags: 9999px
  - Checkbox: 4px

## Shadows
- **Card rest:** 0 1px 2px rgba(0,0,0,0.08), 0 4px 12px rgba(0,0,0,0.05)
- **Card hover:** 0 2px 4px rgba(0,0,0,0.08), 0 8px 24px rgba(0,0,0,0.12)
- **Drag overlay:** 0 4px 8px rgba(0,0,0,0.12), 0 16px 48px rgba(0,0,0,0.16)
- **Input focus:** 0 0 0 2px #FF385C (ring, not shadow)

## Motion
- **Approach:** Intentional (quick, confident, no bounce)
- **Easing:** enter(ease-out) exit(ease-in) move(ease-in-out)
- **Duration:** micro(100ms) short(200ms) medium(300ms)
- **No spring/overshoot.** Airbnb transitions are smooth and decisive.

## Decisions Log
| Date | Decision | Rationale |
|------|----------|-----------|
| 2026-04-13 | Airbnb-inspired design system | User requested Airbnb aesthetic for todo app |
| 2026-04-13 | Plus Jakarta Sans over Cereal | Cereal is proprietary, Plus Jakarta Sans is the closest free geometric sans-serif |
| 2026-04-13 | #FF385C coral accent | Airbnb's Rausch Pink, unusual for todo apps, creates warm personality |
| 2026-04-13 | 12px card border-radius | Airbnb signature, friendlier than typical task app 4-8px |
| 2026-04-13 | Removed overshoot animation | Airbnb uses smooth ease, not spring physics |
