import Database from "better-sqlite3";
import path from "path";

const dbPath = path.join(process.cwd(), "data", "todos.db");
const db = new Database(dbPath);

db.pragma("journal_mode = WAL");

db.exec(`
  CREATE TABLE IF NOT EXISTS todos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    text TEXT NOT NULL,
    completed INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    position REAL NOT NULL DEFAULT 0,
    notes TEXT DEFAULT NULL
  )
`);

// Migrations
const columns = db.prepare("PRAGMA table_info(todos)").all() as { name: string }[];
if (!columns.some((c) => c.name === "position")) {
  db.exec("ALTER TABLE todos ADD COLUMN position REAL NOT NULL DEFAULT 0");
  db.exec("UPDATE todos SET position = id * 1000.0");
}
if (!columns.some((c) => c.name === "notes")) {
  db.exec("ALTER TABLE todos ADD COLUMN notes TEXT DEFAULT NULL");
}

export interface Todo {
  id: number;
  text: string;
  completed: number;
  created_at: string;
  position: number;
  notes: string | null;
}

export function getAllTodos(): Todo[] {
  return db.prepare("SELECT * FROM todos ORDER BY position ASC").all() as Todo[];
}

export function createTodo(text: string): Todo {
  const minPos = db.prepare("SELECT MIN(position) as min_pos FROM todos").get() as { min_pos: number | null };
  const newPosition = (minPos.min_pos ?? 0) - 1000.0;
  const stmt = db.prepare("INSERT INTO todos (text, position) VALUES (?, ?)");
  const result = stmt.run(text, newPosition);
  return db.prepare("SELECT * FROM todos WHERE id = ?").get(result.lastInsertRowid) as Todo;
}

export function toggleTodo(id: number): Todo | undefined {
  db.prepare("UPDATE todos SET completed = CASE WHEN completed = 0 THEN 1 ELSE 0 END WHERE id = ?").run(id);
  return db.prepare("SELECT * FROM todos WHERE id = ?").get(id) as Todo | undefined;
}

export function reorderTodo(id: number, newPosition: number): Todo | undefined {
  db.prepare("UPDATE todos SET position = ? WHERE id = ?").run(newPosition, id);
  return db.prepare("SELECT * FROM todos WHERE id = ?").get(id) as Todo | undefined;
}

export function updateTodo(id: number, text?: string, notes?: string | null): Todo | undefined {
  if (text !== undefined) {
    db.prepare("UPDATE todos SET text = ? WHERE id = ?").run(text, id);
  }
  if (notes !== undefined) {
    db.prepare("UPDATE todos SET notes = ? WHERE id = ?").run(notes, id);
  }
  return db.prepare("SELECT * FROM todos WHERE id = ?").get(id) as Todo | undefined;
}

export function deleteTodo(id: number): boolean {
  const result = db.prepare("DELETE FROM todos WHERE id = ?").run(id);
  return result.changes > 0;
}
