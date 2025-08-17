import { Todo } from "@/types";
import { NextResponse } from "next/server";
import { todos } from "@/lib/store";

interface Context {
  params: Promise<{
    id: string;
  }>;
}

export async function PUT(request: Request, { params }: Context) {
  const { id } = await params;
  const todoId = parseInt(id);
  const body: Partial<Todo> = await request.json();
  const todoIndex = todos.findIndex((todo) => +todo.id === todoId);

  if (todoIndex === -1) {
    NextResponse.json({ message: "Todo not found" }, { status: 404 });
  }

  if (body.title !== undefined) todos[todoIndex].title = body.title;
  if (body.completed !== undefined) todos[todoIndex].completed = body.completed;

  return NextResponse.json(todos[todoIndex], { status: 200 });
}

export async function DELETE(request: Request, { params }: Context) {
  const { id } = await params;
  const todoId = parseInt(id);
  const todoIndex = todos.findIndex((todo) => todo.id === todoId);

  if (todoIndex === -1) {
    NextResponse.json({ message: "Todo not found" }, { status: 404 });
  }

  const deleteTodo = todos.splice(todoIndex, 1);
  return NextResponse.json(deleteTodo, { status: 200 });
}
