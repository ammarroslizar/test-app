# Changelog

All notable changes to this project will be documented in this file.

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
