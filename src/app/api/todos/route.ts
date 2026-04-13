import { NextRequest, NextResponse } from "next/server";
import { getAllTodos, createTodo, toggleTodo, reorderTodo, deleteTodo } from "@/lib/db";

export async function GET() {
  const todos = getAllTodos();
  return NextResponse.json(todos);
}

export async function POST(request: NextRequest) {
  const { text } = await request.json();
  if (!text || typeof text !== "string" || text.trim().length === 0) {
    return NextResponse.json({ error: "Text is required" }, { status: 400 });
  }
  const todo = createTodo(text.trim());
  return NextResponse.json(todo, { status: 201 });
}

export async function PUT(request: NextRequest) {
  const { id } = await request.json();
  if (!id || typeof id !== "number") {
    return NextResponse.json({ error: "Valid id is required" }, { status: 400 });
  }
  const todo = toggleTodo(id);
  if (!todo) {
    return NextResponse.json({ error: "Todo not found" }, { status: 404 });
  }
  return NextResponse.json(todo);
}

export async function PATCH(request: NextRequest) {
  const { id, position } = await request.json();
  if (!id || typeof id !== "number" || typeof position !== "number") {
    return NextResponse.json({ error: "Valid id and position are required" }, { status: 400 });
  }
  const todo = reorderTodo(id, position);
  if (!todo) {
    return NextResponse.json({ error: "Todo not found" }, { status: 404 });
  }
  return NextResponse.json(todo);
}

export async function DELETE(request: NextRequest) {
  const { id } = await request.json();
  if (!id || typeof id !== "number") {
    return NextResponse.json({ error: "Valid id is required" }, { status: 400 });
  }
  const deleted = deleteTodo(id);
  if (!deleted) {
    return NextResponse.json({ error: "Todo not found" }, { status: 404 });
  }
  return NextResponse.json({ success: true });
}
