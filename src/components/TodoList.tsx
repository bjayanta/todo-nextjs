"use client";

import { Todo } from "@/types";

interface TodoListProps {
  todos: Todo[];
  onToggle: (todo: Todo) => void;
  onDelete: (id: number) => void;
}

export default function TodoList({ todos, onToggle, onDelete }: TodoListProps) {
  if (todos.length === 0) {
    return <p className="text-gray-500 mt-4">No todos yet 🚀</p>;
  }

  return (
    <ul className="space-y-2 mt-4">
      {todos.map((todo) => (
        <li
          key={todo.id}
          className="flex items-center justify-between p-2 bg-white rounded-lg shadow"
        >
          <span
            onClick={() => onToggle(todo)}
            className={`cursor-pointer ${
              todo.completed ? "line-through text-gray-400" : "text-black"
            }`}
          >
            {todo.title}
          </span>
          <button
            onClick={() => onDelete(todo.id)}
            className="ml-4 text-red-500 hover:text-red-700"
          >
            X
          </button>
        </li>
      ))}
    </ul>
  );
}
