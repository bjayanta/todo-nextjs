import { Todo } from "@/types";
import { NextResponse } from "next/server";
import { todos } from "@/lib/store";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const searchTerm = searchParams.get("search");
  const pageParam = parseInt(searchParams.get("page") || "1");
  const limitParam = parseInt(searchParams.get("limit") || "3");

  let filteredTodos = todos;

  if (searchTerm) {
    filteredTodos = todos.filter((todo) =>
      todo.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }

  const total = filteredTodos.length;
  const start = (pageParam - 1) * limitParam;
  const end = start + limitParam;
  const paginated = filteredTodos.slice(start, end);

  return NextResponse.json({ todos: paginated, total });
}

export async function POST(request: Request) {
  const { title }: { title: string } = await request.json();

  if (!title) {
    return NextResponse.json({ message: "Title is required" }, { status: 400 });
  }

  const newTodo: Todo = {
    id: todos.length + 1,
    title,
    completed: false,
  };

  todos.push(newTodo);
  return NextResponse.json(newTodo, { status: 201 });
}
