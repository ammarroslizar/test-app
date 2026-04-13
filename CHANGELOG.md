# Changelog

All notable changes to this project will be documented in this file.

## [0.3.0.0] - 2026-04-14

### Added
- Inline editing: double-click any todo text to edit in place (Enter saves, Escape cancels)
- Expandable notes panel: click chevron to add context or details to any task
- Notes persist to SQLite with new `notes` column
- Airbnb-inspired design system (Plus Jakarta Sans, coral accent #FF385C, 12px card radius, layered shadows)
- Light/dark mode toggle with smooth 300ms transition
- DESIGN.md with full design token documentation

### Changed
- Grip handles now hidden by default, appear on hover (zero-width collapse)
- Updated copy: "Let's Get Stuff Done" heading, "What's the plan, boss?" placeholder
- Replaced overshoot spring animation with smooth Airbnb-style ease
- Responsive heading size for mobile viewports

### Fixed
- Touch targets increased to 44px minimum (accessibility)
- Added prefers-reduced-motion media query
- Added focus-visible ring for keyboard navigation

## [0.2.0.0] - 2026-04-13

### Added
- Drag-and-drop reordering with @dnd-kit (accessible, touch-friendly, keyboard support)
- Polished animations: drag overlay with elevation, overshoot settle, slide-in on add, fade-out on delete
- Float-based position column in SQLite for persistent custom ordering
- PATCH /api/todos endpoint for reorder persistence
- Grip handle icons on each todo item
- Vitest + React Testing Library test framework with 5 database tests
- GitHub Actions CI pipeline for automated testing
- QA report with 100/100 health score
- Gstack skill routing rules in CLAUDE.md

### Fixed
- Position validation now rejects NaN/Infinity values via Number.isFinite()
- CI workflow uses concurrency groups to prevent duplicate runs

## [0.1.0.0] - 2026-04-13

### Added
- Todo app MVP with Next.js 16 + SQLite
- Add, toggle, delete todos with persistent storage
- Dark mode support via Tailwind CSS
