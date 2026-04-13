"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
  type DragStartEvent,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

interface Todo {
  id: number;
  text: string;
  completed: number;
  created_at: string;
  position: number;
}

function GripIcon() {
  return (
    <svg
      className="w-4 h-4"
      style={{ color: "var(--color-text-disabled)" }}
      viewBox="0 0 16 16"
      fill="currentColor"
    >
      <circle cx="5" cy="3" r="1.5" />
      <circle cx="11" cy="3" r="1.5" />
      <circle cx="5" cy="8" r="1.5" />
      <circle cx="11" cy="8" r="1.5" />
      <circle cx="5" cy="13" r="1.5" />
      <circle cx="11" cy="13" r="1.5" />
    </svg>
  );
}

function SortableTodo({
  todo,
  onToggle,
  onRemove,
  isRemoving,
}: {
  todo: Todo;
  onToggle: (id: number) => void;
  onRemove: (id: number) => void;
  isRemoving: boolean;
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: todo.id,
    transition: {
      duration: 200,
      easing: "ease-out",
    },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : isRemoving ? 0 : 1,
    scale: isRemoving ? "0.97" : "1",
    backgroundColor: "var(--color-surface)",
    boxShadow: "var(--shadow-card)",
    borderRadius: "var(--radius-card)",
  };

  return (
    <li
      ref={setNodeRef}
      style={style}
      className={`todo-item flex items-center gap-4 p-4 ${
        isDragging ? "z-10" : ""
      }`}
    >
      <button
        className="cursor-grab active:cursor-grabbing touch-none p-2 -m-2 rounded-[var(--radius-input)] transition-colors duration-200 min-w-[44px] min-h-[44px] flex items-center justify-center"
        style={{
          color: "var(--color-text-disabled)",
        }}
        {...attributes}
        {...listeners}
      >
        <GripIcon />
      </button>
      <button
        onClick={() => onToggle(todo.id)}
        className="checkbox-btn w-5 h-5 rounded flex items-center justify-center transition-all duration-200 border-2 relative after:absolute after:inset-[-12px] after:content-['']"
        style={{
          backgroundColor: todo.completed ? "var(--color-accent)" : "transparent",
          borderColor: todo.completed ? "var(--color-accent)" : "var(--color-border)",
        }}
      >
        {todo.completed ? (
          <svg
            className="w-3 h-3 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={3}
              d="M5 13l4 4L19 7"
            />
          </svg>
        ) : null}
      </button>
      <span
        className="flex-1 transition-all duration-200"
        style={{
          color: todo.completed ? "var(--color-text-disabled)" : "var(--color-text)",
          textDecoration: todo.completed ? "line-through" : "none",
          fontSize: "16px",
          fontWeight: 400,
        }}
      >
        {todo.text}
      </span>
      <button
        onClick={() => onRemove(todo.id)}
        className="p-3 -m-2 rounded-[var(--radius-input)] transition-all duration-200"
        style={{ color: "var(--color-text-secondary)" }}
        onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-error)")}
        onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-text-secondary)")}
      >
        <svg
          className="w-4 h-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>
    </li>
  );
}

function DragOverlayContent({ todo }: { todo: Todo }) {
  return (
    <li
      className="flex items-center gap-4 p-4 list-none"
      style={{
        backgroundColor: "var(--color-surface)",
        borderRadius: "var(--radius-card)",
        boxShadow: "var(--shadow-drag)",
        transform: "scale(1.02)",
      }}
    >
      <div className="p-1 -m-1" style={{ color: "var(--color-text-disabled)" }}>
        <GripIcon />
      </div>
      <div
        className="w-5 h-5 rounded flex items-center justify-center border-2"
        style={{
          backgroundColor: todo.completed ? "var(--color-accent)" : "transparent",
          borderColor: todo.completed ? "var(--color-accent)" : "var(--color-border)",
        }}
      >
        {todo.completed ? (
          <svg
            className="w-3 h-3 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={3}
              d="M5 13l4 4L19 7"
            />
          </svg>
        ) : null}
      </div>
      <span
        className="flex-1"
        style={{
          color: todo.completed ? "var(--color-text-disabled)" : "var(--color-text)",
          textDecoration: todo.completed ? "line-through" : "none",
          fontSize: "16px",
        }}
      >
        {todo.text}
      </span>
    </li>
  );
}

function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const isDark = saved ? saved === "dark" : prefersDark;
    setDark(isDark);
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
  }, []);

  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.add("theme-transition");
    document.documentElement.setAttribute("data-theme", next ? "dark" : "light");
    localStorage.setItem("theme", next ? "dark" : "light");
    setTimeout(() => document.documentElement.classList.remove("theme-transition"), 350);
  }

  return (
    <button
      onClick={toggle}
      className="p-3 rounded-[var(--radius-input)] transition-all duration-200"
      style={{ color: "var(--color-text-secondary)" }}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {dark ? (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ) : (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
        </svg>
      )}
    </button>
  );
}

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState("");
  const [activeDragId, setActiveDragId] = useState<number | null>(null);
  const [removingId, setRemovingId] = useState<number | null>(null);
  const [newTodoId, setNewTodoId] = useState<number | null>(null);
  const prevTodosRef = useRef<Todo[]>([]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  useEffect(() => {
    fetch("/api/todos")
      .then((r) => r.json())
      .then(setTodos);
  }, []);

  async function addTodo(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim()) return;
    const res = await fetch("/api/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: input.trim() }),
    });
    const todo = await res.json();
    setNewTodoId(todo.id);
    setTodos([todo, ...todos]);
    setInput("");
    setTimeout(() => setNewTodoId(null), 300);
  }

  const toggle = useCallback(async (id: number) => {
    const res = await fetch("/api/todos", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    const updated = await res.json();
    setTodos((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
  }, []);

  const remove = useCallback(async (id: number) => {
    setRemovingId(id);
    await new Promise((resolve) => setTimeout(resolve, 200));
    await fetch("/api/todos", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    setTodos((prev) => prev.filter((t) => t.id !== id));
    setRemovingId(null);
  }, []);

  function handleDragStart(event: DragStartEvent) {
    setActiveDragId(event.active.id as number);
    prevTodosRef.current = [...todos];
  }

  async function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    setActiveDragId(null);

    if (!over || active.id === over.id) return;

    const oldIndex = todos.findIndex((t) => t.id === active.id);
    const newIndex = todos.findIndex((t) => t.id === over.id);

    if (oldIndex === -1 || newIndex === -1) return;

    const reordered = arrayMove(todos, oldIndex, newIndex);

    let newPosition: number;
    if (newIndex === 0) {
      newPosition = (reordered[1]?.position ?? 0) - 1000.0;
    } else if (newIndex === reordered.length - 1) {
      newPosition = reordered[newIndex - 1].position + 1000.0;
    } else {
      newPosition =
        (reordered[newIndex - 1].position + reordered[newIndex + 1].position) /
        2;
    }

    const updatedTodos = reordered.map((t) =>
      t.id === active.id ? { ...t, position: newPosition } : t
    );
    setTodos(updatedTodos);

    try {
      await fetch("/api/todos", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: active.id, position: newPosition }),
      });
    } catch {
      setTodos(prevTodosRef.current);
    }
  }

  const activeTodo = activeDragId
    ? todos.find((t) => t.id === activeDragId)
    : null;

  return (
    <div
      className="min-h-screen py-12 px-6 md:py-16 md:px-8"
      style={{ backgroundColor: "var(--color-bg)" }}
    >
      <div className="max-w-[540px] mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1
            className="font-bold"
            style={{
              fontSize: "32px",
              color: "var(--color-text)",
              letterSpacing: "-0.02em",
            }}
          >
            Let's Get Stuff Done
          </h1>
          <ThemeToggle />
        </div>

        <form onSubmit={addTodo} className="flex gap-3 mb-8">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="What's the plan, boss?"
            className="flex-1 px-4 py-3 transition-all duration-200 outline-none"
            style={{
              backgroundColor: "var(--color-surface)",
              border: "1px solid var(--color-border)",
              borderRadius: "var(--radius-input)",
              color: "var(--color-text)",
              fontSize: "16px",
            }}
            onFocus={(e) => {
              e.currentTarget.style.borderColor = "var(--color-accent)";
              e.currentTarget.style.boxShadow = "0 0 0 2px var(--color-accent)";
            }}
            onBlur={(e) => {
              e.currentTarget.style.borderColor = "var(--color-border)";
              e.currentTarget.style.boxShadow = "none";
            }}
          />
          <button
            type="submit"
            className="px-5 py-3 font-semibold text-white transition-all duration-200"
            style={{
              backgroundColor: "var(--color-accent)",
              borderRadius: "var(--radius-input)",
              fontSize: "16px",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "var(--color-accent-hover)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = "var(--color-accent)")
            }
          >
            Add
          </button>
        </form>

        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={todos.map((t) => t.id)}
            strategy={verticalListSortingStrategy}
          >
            <ul className="flex flex-col gap-3">
              {todos.map((todo) => (
                <div
                  key={todo.id}
                  className={newTodoId === todo.id ? "animate-slide-in" : ""}
                >
                  <SortableTodo
                    todo={todo}
                    onToggle={toggle}
                    onRemove={remove}
                    isRemoving={removingId === todo.id}
                  />
                </div>
              ))}
            </ul>
          </SortableContext>
          <DragOverlay
            dropAnimation={{
              duration: 200,
              easing: "ease-out",
            }}
          >
            {activeTodo ? <DragOverlayContent todo={activeTodo} /> : null}
          </DragOverlay>
        </DndContext>

        {todos.length === 0 && (
          <p
            className="text-center mt-12"
            style={{
              color: "var(--color-text-secondary)",
              fontSize: "16px",
            }}
          >
            All clear! Time to relax... or add something wild.
          </p>
        )}
      </div>
    </div>
  );
}
