"use client";

import { useState, useEffect, useCallback } from "react";
import { Todo, Priority } from "../types/todo";
import toast from "react-hot-toast";

export const useTodos = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load todos from localStorage on mount
  useEffect(() => {
    const savedTodos = localStorage.getItem("todos");
    if (savedTodos) {
      try {
        setTodos(JSON.parse(savedTodos));
      } catch (e) {
        console.error("Failed to parse todos from localStorage", e);
      }
    }
    setIsLoaded(true);

    // Request notification permission
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission();
    }
  }, []);

  // Save todos to localStorage whenever they change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("todos", JSON.stringify(todos));
    }
  }, [todos, isLoaded]);

  // Reminder Logic: Check for due tasks every minute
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
            new Date(todo.dueDate).getTime() <= now.getTime() + 5 * 60000 // 5 minutes lead time
          ) {
            // Trigger Notification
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
    // Logic for success toast is handled by finding the todo state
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

  return {
    todos,
    addTodo,
    toggleTodo,
    editTodo,
    deleteTodo,
    isLoaded,
  };
};
