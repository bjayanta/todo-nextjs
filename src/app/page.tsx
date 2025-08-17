"use client";

import AddTodoForm from "@/components/AddTodoForm";
import SearchBar from "@/components/SearchBar";
import TodoList from "@/components/TodoList";
import { Todo } from "@/types";
import { useEffect, useState } from "react";

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const limit = 3;

  const fetchTodos = async (query = "", pageNum = 1) => {
    setLoading(true);
    const res = await fetch(
      `/api/todos?search=${query}&page=${pageNum}&limit=${limit}`
    );
    const data = await res.json();
    setTodos(data.todos);
    setTotal(data.total);
    setLoading(false);
  };

  useEffect(() => {
    fetchTodos(search, page);
  }, [search, page]);

  const handleAdd = (todo: Todo) => {
    setTodos((prev) => [...prev, todo]);
    setTotal((prev) => prev + 1);
  };

  const handleToggle = async (todo: Todo) => {
    const res = await fetch(`/api/todos/${todo.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ completed: !todo.completed }),
    });
    if (res.ok) {
      const updated = await res.json();
      setTodos((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
    }
  };

  const handleDelete = async (id: number) => {
    const res = await fetch(`/api/todos/${id}`, { method: "DELETE" });
    console.log(res);
    if (res.ok) {
      setTodos((prev) => prev.filter((t) => t.id !== id));
    }
  };

  const totalPages = Math.ceil(total / limit);

  return (
    <main className="max-w-md mx-auto mt-10">
      <h1 className="text-2xl font-bold mb-4">✅ My Todo App</h1>

      <SearchBar
        value={search}
        onChange={(v) => {
          setSearch(v);
          setPage(1);
        }}
        placeholder="Search todos..."
      />

      <AddTodoForm onAdd={handleAdd} />

      {loading ? (
        <p>Loading todos...</p>
      ) : (
        <>
          {totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-4">
              <button
                onClick={() => setPage((p) => Math.max(p - 1, 1))}
                disabled={page === 1}
                className="px-3 py-1 border rounded disabled:opacity-50"
              >
                Prev
              </button>
              <span className="px-3 py-1">
                {page} / {totalPages}
              </span>
              <button
                onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
                disabled={page === totalPages}
                className="px-3 py-1 border rounded disabled:opacity-50"
              >
                Next
              </button>
            </div>
          )}

          <TodoList
            todos={todos}
            onToggle={handleToggle}
            onDelete={handleDelete}
          />
        </>
      )}
    </main>
  );
}
