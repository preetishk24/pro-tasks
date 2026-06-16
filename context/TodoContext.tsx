"use client";

import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from "react";
import { Todo, Priority } from "../types/todo";
import toast from "react-hot-toast";

interface TodoContextType {
  todos: Todo[];
  addTodo: (text: string, priority: Priority, category: string, dueDate?: string) => void;
  toggleTodo: (id: string) => void;
  editTodo: (id: string, updates: Partial<Todo>) => void;
  deleteTodo: (id: string) => void;
  isLoaded: boolean;
}

const TodoContext = createContext<TodoContextType | undefined>(undefined);

export const TodoProvider = ({ children }: { children: ReactNode }) => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const savedTodos = localStorage.getItem("todos");
    if (savedTodos) {
      try {
        setTodos(JSON.parse(savedTodos));
      } catch (e) {
        console.error("Failed to parse todos", e);
      }
    }
    setIsLoaded(true);

    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission();
    }
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("todos", JSON.stringify(todos));
    }
  }, [todos, isLoaded]);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      setTodos((currentTodos) => {
        let changed = false;
        const nextTodos = currentTodos.map((todo) => {
          if (
            todo.dueDate &&
            !todo.completed &&
            !todo.notified &&
            new Date(todo.dueDate).getTime() <= now.getTime() + 5 * 60000
          ) {
            if ("Notification" in window && Notification.permission === "granted") {
              new Notification("Task Reminder", {
                body: `"${todo.text}" is due soon!`,
                icon: "/icon.svg",
              });
            }
            changed = true;
            return { ...todo, notified: true };
          }
          return todo;
        });
        return changed ? nextTodos : currentTodos;
      });
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  const addTodo = useCallback((text: string, priority: Priority, category: string, dueDate?: string) => {
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text,
      completed: false,
      priority,
      category,
      dueDate,
      notified: false,
    };
    setTodos((prev) => [...prev, newTodo]);
    toast.success("Task added!");
  }, []);

  const toggleTodo = useCallback((id: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }, []);

  const editTodo = useCallback((id: string, updates: Partial<Todo>) => {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, ...updates, notified: false } : todo))
    );
    toast.success("Task updated!");
  }, []);

  const deleteTodo = useCallback((id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
    toast.error("Task deleted");
  }, []);

  return (
    <TodoContext.Provider value={{ todos, addTodo, toggleTodo, editTodo, deleteTodo, isLoaded }}>
      {children}
    </TodoContext.Provider>
  );
};

export const useTodoContext = () => {
  const context = useContext(TodoContext);
  if (context === undefined) {
    throw new Error("useTodoContext must be used within a TodoProvider");
  }
  return context;
};
