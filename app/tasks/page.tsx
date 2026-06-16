"use client";

import { useState, useMemo } from "react";
import { useTodoContext } from "../../context/TodoContext";
import { TodoItem } from "../../components/TodoItem";
import { TodoForm } from "../../components/TodoForm";
import { Priority } from "../../types/todo";
import { Filter, LayoutGrid } from "lucide-react";

export default function TasksPage() {
  const { todos, addTodo, toggleTodo, editTodo, deleteTodo, isLoaded } = useTodoContext();
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const categories = ["All", "Personal", "Work", "Shopping", "Health", "Finance"];

  const filteredTodos = useMemo(() => {
    return todos.filter((t) => {
      const statusMatch = 
        filter === "all" ? true : 
        filter === "active" ? !t.completed : t.completed;
      const categoryMatch = categoryFilter === "All" ? true : t.category === categoryFilter;
      return statusMatch && categoryMatch;
    });
  }, [todos, filter, categoryFilter]);

  if (!isLoaded) return null;

  return (
    <div className="space-y-10">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black text-zinc-900 dark:text-white tracking-tight">MY TASKS</h1>
          <p className="text-zinc-500 dark:text-zinc-400 font-medium mt-2">Manage your daily objectives and stay organized.</p>
        </div>
      </header>

      <TodoForm onAdd={addTodo} />

      {/* Filters */}
      <div className="flex flex-col gap-6 bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center gap-4 overflow-x-auto pb-2 no-scrollbar">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-zinc-100 dark:bg-zinc-800 rounded-xl text-zinc-400">
            <Filter size={14} />
            <span className="text-[10px] font-black uppercase tracking-widest">Status</span>
          </div>
          {(["all", "active", "completed"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                filter === f
                  ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 shadow-lg"
                  : "text-zinc-500 hover:bg-zinc-50 dark:hover:bg-zinc-800"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4 overflow-x-auto pb-2 no-scrollbar border-t border-zinc-50 dark:border-zinc-800 pt-4">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-zinc-100 dark:bg-zinc-800 rounded-xl text-zinc-400">
            <LayoutGrid size={14} />
            <span className="text-[10px] font-black uppercase tracking-widest">Category</span>
          </div>
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategoryFilter(c)}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                categoryFilter === c
                  ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 shadow-lg"
                  : "text-zinc-500 hover:bg-zinc-50 dark:hover:bg-zinc-800"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {filteredTodos.length === 0 ? (
          <div className="py-20 bg-zinc-50 dark:bg-zinc-900/50 rounded-3xl border-2 border-dashed border-zinc-200 dark:border-zinc-800 text-center">
            <p className="text-zinc-400 font-bold">No tasks found in this view.</p>
          </div>
        ) : (
          filteredTodos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
              onEdit={editTodo}
            />
          ))
        )}
      </div>
    </div>
  );
}
