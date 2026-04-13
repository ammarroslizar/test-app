# Sprint: Todo App MVP

> Build a functional todo app with persistent storage that lets users manage their tasks.

## Acceptance Criteria

Every criterion must be user-observable and verifiable without reading code.
Format: "User can [action] and [observable result]."

| # | Criterion | Status |
|---|-----------|--------|
| 1 | User can type a task and press Enter, and see it appear at the bottom of the list | not started |
| 2 | User can click a todo to mark it complete, and see it visually crossed out with a strikethrough | not started |
| 3 | User can click a delete button on a todo, and see it disappear from the list | not started |
| 4 | User can refresh the page and see all their todos preserved exactly as they left them | not started |

Status values: `not started` | `in progress` | `confirmed`

## Non-Goals

Explicit scope boundaries. What this sprint deliberately does NOT do.

- No user authentication or multi-user support
- No drag-and-drop reordering
- No due dates, labels, or priority levels
- No mobile-specific responsive design beyond basic readability

## Key Decisions

Choices made during planning and their rationale. Reference these when skills
ask "why was this done this way?"

| Decision | Chosen | Rejected | Why |
|----------|--------|----------|-----|
| Database | SQLite via better-sqlite3 | PostgreSQL, Prisma | Zero-config, single file, perfect for MVP |
| Framework | Next.js 15 App Router | Remix, plain Express | Most popular, good DX, API routes built in |
| Styling | Tailwind CSS | CSS Modules, styled-components | Comes with create-next-app, fast to prototype |

## Context for Skills

Background that planning and review skills need to do their job well.

- **Problem:** Need a working todo app to test the full gstack sprint workflow end-to-end
- **Prior art:** Standard CRUD todo app pattern
- **Constraints:** Must be completable in one session, must exercise all 4 acceptance criteria
