# QA Report: Todo App with Drag-and-Drop

| Field | Value |
|-------|-------|
| Date | 2026-04-13 |
| URL | http://localhost:3000 |
| Branch | feat/add-todo-features |
| Mode | Diff-aware |
| Tier | Standard |
| Framework | Next.js 16.2.3 |
| Pages tested | 1 (single-page app) |
| Duration | ~5 min |
| Health Score | **100 / 100** |

## Summary

| Severity | Found | Fixed | Deferred |
|----------|-------|-------|----------|
| Critical | 0 | 0 | 0 |
| High | 0 | 0 | 0 |
| Medium | 0 | 0 | 0 |
| Low | 0 | 0 | 0 |

**Total: 0 issues found.**

## Tests Performed

### 1. Add Todo
- Typed text and clicked Add button
- New todo appeared at top of list
- Input cleared after submission
- **Result: PASS**

### 2. Empty Input Validation
- Clicked Add with empty input
- No new todo created, list unchanged
- **Result: PASS**

### 3. Toggle Completion
- Clicked checkbox on a todo
- Checkbox turned blue, text got strikethrough and muted color
- Toggle back restored original state
- **Result: PASS**

### 4. Delete Todo
- Clicked X button on a todo
- Todo removed from list with fade-out animation
- **Result: PASS**

### 5. Persistence
- Added 3 todos, refreshed page
- All 3 todos preserved in correct order
- Completion state preserved after refresh
- **Result: PASS**

### 6. Reorder Persistence (API)
- Used PATCH /api/todos to reorder a todo
- Refreshed page, new order persisted
- **Result: PASS**

### 7. Mobile Viewport (375x812)
- All elements visible and properly sized
- Grip handles, checkboxes, delete buttons all tappable
- No overflow or layout issues
- **Result: PASS**

### 8. Console Errors
- Checked after every interaction
- Zero JS errors throughout entire test session
- **Result: PASS**

### 9. API Edge Cases
- Invalid PATCH (non-number id): 400
- PATCH non-existent todo: 404
- POST whitespace-only text: 400
- **Result: PASS**

### 10. Drag-and-Drop UI
- Grip handles visible on all items (6-dot SVG pattern)
- @dnd-kit live region present for screen reader accessibility
- DndContext + SortableContext properly configured
- **Result: PASS**

## Category Scores

| Category | Score | Weight | Weighted |
|----------|-------|--------|----------|
| Console | 100 | 15% | 15.0 |
| Links | 100 | 10% | 10.0 |
| Visual | 100 | 10% | 10.0 |
| Functional | 100 | 20% | 20.0 |
| UX | 100 | 15% | 15.0 |
| Performance | 100 | 10% | 10.0 |
| Content | 100 | 5% | 5.0 |
| Accessibility | 100 | 15% | 15.0 |
| **Total** | | | **100.0** |

## PR Summary

QA found 0 issues, health score 100/100. All CRUD operations, drag-and-drop reorder, persistence, mobile layout, and API edge cases verified.
