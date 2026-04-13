# Todo App

A beautifully polished todo app with drag-and-drop reordering, inline editing, and expandable notes. Airbnb-inspired design system with light/dark mode.

## Features

- **Drag-and-drop reordering** with smooth animations (powered by @dnd-kit)
- **Inline editing** — double-click any task to edit it in place
- **Expandable notes** — click the chevron to add details to any task
- **Light/dark mode** toggle with smooth transition
- **Persistent storage** — everything saves to SQLite, survives page refresh
- **Keyboard accessible** — tab navigation, Enter/Escape for editing, focus-visible rings
- **Responsive** — works on desktop and mobile
- **44px touch targets** — meets accessibility guidelines

## Tech Stack

- **Next.js 16** (App Router, React Server Components)
- **React 19** with TypeScript
- **SQLite** via better-sqlite3 (zero-config, file-based)
- **Tailwind CSS 4** with CSS custom properties for theming
- **@dnd-kit** for accessible drag-and-drop
- **Vitest** + React Testing Library for tests
- **GitHub Actions** CI pipeline

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Design System

The app follows an Airbnb-inspired design system documented in `DESIGN.md`:

- **Font:** Plus Jakarta Sans (closest free match to Airbnb Cereal)
- **Accent:** #FF385C (Rausch Coral)
- **Cards:** 12px border radius with layered shadows
- **Spacing:** 8px base unit, spacious density
- **Motion:** 200ms ease-out transitions, no spring/bounce

## Running Tests

```bash
npm test
```

## Project Structure

```
src/
  app/
    api/todos/route.ts   — REST API (GET, POST, PUT, PATCH, DELETE)
    globals.css           — Design tokens and animations
    layout.tsx            — Root layout with Plus Jakarta Sans
    page.tsx              — Main app (DnD, inline edit, notes, theme toggle)
  lib/
    db.ts                 — SQLite database layer
data/
  todos.db               — SQLite database file
test/
  db.test.ts             — Database operation tests
DESIGN.md                — Design system documentation
```
