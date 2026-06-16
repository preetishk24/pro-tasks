"use client";

import { useState } from "react";
import { Todo, Priority } from "../types/todo";
import { Check, Trash2, Edit2, X, Save, Calendar, Tag, Flag } from "lucide-react";

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, updates: Partial<Todo>) => void;
}

export const TodoItem = ({ todo, onToggle, onDelete, onEdit }: TodoItemProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleSave = () => {
    if (editText.trim() && editText !== todo.text) {
      onEdit(todo.id, { text: editText });
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditText(todo.text);
    setIsEditing(false);
  };

  const getPriorityColor = (priority: Priority) => {
    switch (priority) {
      case "high": return "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400";
      case "medium": return "bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400";
      case "low": return "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400";
      default: return "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400";
    }
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleString([], { 
      month: 'short', 
      day: 'numeric', 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <div className={`group flex flex-col p-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl transition-all hover:shadow-lg hover:border-zinc-300 dark:hover:border-zinc-700 mb-4 ${todo.completed ? 'opacity-75' : ''}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start flex-1 gap-3">
          <button
            onClick={() => onToggle(todo.id)}
            className={`mt-1 flex items-center justify-center w-6 h-6 rounded-full border-2 shrink-0 transition-colors ${
              todo.completed
                ? "bg-green-500 border-green-500 text-white"
                : "border-zinc-300 dark:border-zinc-600 hover:border-green-500"
            }`}
          >
            {todo.completed && <Check size={14} />}
          </button>

          <div className="flex-1 min-w-0">
            {isEditing ? (
              <input
                type="text"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleSave();
                  if (e.key === "Escape") handleCancel();
                }}
                className="w-full px-2 py-1 bg-zinc-100 dark:bg-zinc-800 border-b-2 border-zinc-500 outline-none focus:border-green-500 transition-colors rounded"
                autoFocus
              />
            ) : (
              <span
                onDoubleClick={() => setIsEditing(true)}
                className={`block text-lg font-medium leading-tight transition-all truncate ${
                  todo.completed
                    ? "text-zinc-400 line-through decoration-zinc-400"
                    : "text-zinc-800 dark:text-zinc-200"
                }`}
              >
                {todo.text}
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
          {isEditing ? (
            <>
              <button onClick={handleSave} className="p-2 text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-xl"><Save size={18} /></button>
              <button onClick={handleCancel} className="p-2 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-xl"><X size={18} /></button>
            </>
          ) : (
            <>
              <button onClick={() => setIsEditing(true)} className="p-2 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-xl"><Edit2 size={18} /></button>
              <button onClick={() => onDelete(todo.id)} className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl"><Trash2 size={18} /></button>
            </>
          )}
        </div>
      </div>

      {/* Meta Info */}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className={`flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${getPriorityColor(todo.priority)}`}>
          <Flag size={10} /> {todo.priority}
        </span>
        <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
          <Tag size={10} /> {todo.category}
        </span>
        {todo.dueDate && (
          <span className={`flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
            new Date(todo.dueDate) < new Date() && !todo.completed
              ? "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400"
              : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
          }`}>
            <Calendar size={10} /> {formatDate(todo.dueDate)}
          </span>
        )}
      </div>
    </div>
  );
};
