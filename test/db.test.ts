import { describe, it, expect, beforeEach } from "vitest";
import { getAllTodos, createTodo, toggleTodo, reorderTodo, deleteTodo } from "@/lib/db";

describe("Todo database operations", () => {
  beforeEach(() => {
    // Clean up all existing todos
    const todos = getAllTodos();
    for (const todo of todos) {
      deleteTodo(todo.id);
    }
  });

  it("creates a todo with position at top of list", () => {
    const todo = createTodo("First todo");
    expect(todo.text).toBe("First todo");
    expect(todo.completed).toBe(0);
    expect(todo.position).toBeDefined();
    expect(typeof todo.position).toBe("number");
  });

  it("returns todos ordered by position ascending", () => {
    const first = createTodo("First");
    const second = createTodo("Second");
    const third = createTodo("Third");

    const todos = getAllTodos();
    // Newest should be first (lowest position)
    expect(todos[0].text).toBe("Third");
    expect(todos[1].text).toBe("Second");
    expect(todos[2].text).toBe("First");
    expect(todos[0].position).toBeLessThan(todos[1].position);
  });

  it("toggles completion state", () => {
    const todo = createTodo("Toggle me");
    expect(todo.completed).toBe(0);

    const toggled = toggleTodo(todo.id);
    expect(toggled?.completed).toBe(1);

    const toggledBack = toggleTodo(todo.id);
    expect(toggledBack?.completed).toBe(0);
  });

  it("reorders a todo to a new position", () => {
    createTodo("A");
    createTodo("B");
    createTodo("C");

    const before = getAllTodos();
    // C, B, A (newest first)
    const cTodo = before[0];

    // Move C to after A (highest position + 1000)
    reorderTodo(cTodo.id, before[2].position + 500);

    const after = getAllTodos();
    // B, A, C now
    expect(after[0].text).toBe("B");
    expect(after[2].text).toBe("C");
  });

  it("deletes a todo", () => {
    const todo = createTodo("Delete me");
    expect(deleteTodo(todo.id)).toBe(true);
    expect(deleteTodo(todo.id)).toBe(false); // already deleted

    const todos = getAllTodos();
    expect(todos.find((t) => t.id === todo.id)).toBeUndefined();
  });
});
