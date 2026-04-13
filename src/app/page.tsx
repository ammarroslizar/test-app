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
      className="w-4 h-4 text-zinc-400 dark:text-zinc-600"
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
      duration: 300,
      easing: "cubic-bezier(0.34, 1.56, 0.64, 1)",
    },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : isRemoving ? 0 : 1,
    scale: isRemoving ? "0.95" : "1",
  };

  return (
    <li
      ref={setNodeRef}
      style={style}
      className={`todo-item flex items-center gap-3 p-3 bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-800 ${
        isDragging ? "z-10" : ""
      }`}
    >
      <button
        className="cursor-grab active:cursor-grabbing touch-none p-1 -m-1 rounded hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
        {...attributes}
        {...listeners}
      >
        <GripIcon />
      </button>
      <button
        onClick={() => onToggle(todo.id)}
        className={`checkbox-btn w-5 h-5 rounded border-2 flex items-center justify-center transition-all duration-200 ${
          todo.completed
            ? "bg-blue-600 border-blue-600"
            : "border-zinc-300 dark:border-zinc-600 hover:border-blue-400"
        }`}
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
        className={`flex-1 transition-all duration-200 ${
          todo.completed
            ? "line-through text-zinc-400 dark:text-zinc-600"
            : "text-zinc-900 dark:text-zinc-100"
        }`}
      >
        {todo.text}
      </span>
      <button
        onClick={() => onRemove(todo.id)}
        className="text-zinc-400 hover:text-red-500 transition-colors"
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
    <li className="flex items-center gap-3 p-3 bg-white dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-800 shadow-xl scale-[1.03] rotate-[1deg] list-none">
      <div className="p-1 -m-1">
        <GripIcon />
      </div>
      <div
        className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
          todo.completed
            ? "bg-blue-600 border-blue-600"
            : "border-zinc-300 dark:border-zinc-600"
        }`}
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
        className={`flex-1 ${
          todo.completed
            ? "line-through text-zinc-400 dark:text-zinc-600"
            : "text-zinc-900 dark:text-zinc-100"
        }`}
      >
        {todo.text}
      </span>
    </li>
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
    setTimeout(() => setNewTodoId(null), 400);
  }

  const toggle = useCallback(
    async (id: number) => {
      const res = await fetch("/api/todos", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      const updated = await res.json();
      setTodos((prev) =>
        prev.map((t) => (t.id === updated.id ? updated : t))
      );
    },
    []
  );

  const remove = useCallback(
    async (id: number) => {
      setRemovingId(id);
      await new Promise((resolve) => setTimeout(resolve, 200));
      await fetch("/api/todos", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      setTodos((prev) => prev.filter((t) => t.id !== id));
      setRemovingId(null);
    },
    []
  );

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

    // Calculate new float position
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

    // Optimistic update
    const updatedTodos = reordered.map((t) =>
      t.id === active.id ? { ...t, position: newPosition } : t
    );
    setTodos(updatedTodos);

    // Persist to server
    try {
      await fetch("/api/todos", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: active.id, position: newPosition }),
      });
    } catch {
      // Rollback on failure
      setTodos(prevTodosRef.current);
    }
  }

  const activeTodo = activeDragId
    ? todos.find((t) => t.id === activeDragId)
    : null;

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 py-12 px-4">
      <div className="max-w-lg mx-auto">
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 mb-8">
          Todos
        </h1>

        <form onSubmit={addTodo} className="flex gap-2 mb-6">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="What needs to be done?"
            className="flex-1 px-4 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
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
            <ul className="space-y-2">
              {todos.map((todo) => (
                <div
                  key={todo.id}
                  className={
                    newTodoId === todo.id
                      ? "animate-slide-in"
                      : ""
                  }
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
          <DragOverlay dropAnimation={{
            duration: 300,
            easing: "cubic-bezier(0.34, 1.56, 0.64, 1)",
          }}>
            {activeTodo ? <DragOverlayContent todo={activeTodo} /> : null}
          </DragOverlay>
        </DndContext>

        {todos.length === 0 && (
          <p className="text-center text-zinc-400 dark:text-zinc-600 mt-8">
            No todos yet. Add one above!
          </p>
        )}
      </div>
    </div>
  );
}
