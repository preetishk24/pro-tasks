"use client";

import { useState } from "react";
import { Priority } from "../types/todo";
import { PlusCircle, Calendar, Flag, Tag, ChevronDown, ChevronUp } from "lucide-react";

interface TodoFormProps {
  onAdd: (text: string, priority: Priority, category: string, dueDate?: string) => void;
}

export const TodoForm = ({ onAdd }: TodoFormProps) => {
  const [text, setText] = useState("");
  const [priority, setPriority] = useState<Priority>("medium");
  const [category, setCategory] = useState("Personal");
  const [dueDate, setDueDate] = useState("");
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onAdd(text.trim(), priority, category, dueDate || undefined);
      setText("");
      setDueDate("");
      setIsExpanded(false);
    }
  };

  const categories = ["Personal", "Work", "Shopping", "Health", "Finance"];
  const priorities: { value: Priority; color: string; label: string }[] = [
    { value: "low", color: "bg-blue-500", label: "Low" },
    { value: "medium", color: "bg-yellow-500", label: "Medium" },
    { value: "high", color: "bg-red-500", label: "High" },
  ];

  return (
    <div className="w-full mb-8 bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-sm overflow-hidden transition-all">
      <form onSubmit={handleSubmit}>
        <div className="flex items-center px-4 py-3">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onFocus={() => setIsExpanded(true)}
            placeholder="Add a new task..."
            className="flex-1 py-2 bg-transparent outline-none text-lg text-zinc-800 dark:text-zinc-200 placeholder:text-zinc-400"
          />
          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-2 text-zinc-400 hover:text-zinc-600 transition-colors"
          >
            {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
          </button>
          <button
            type="submit"
            disabled={!text.trim()}
            className="p-2 text-zinc-400 hover:text-green-500 disabled:opacity-50 transition-colors"
          >
            <PlusCircle size={28} />
          </button>
        </div>

        {isExpanded && (
          <div className="px-4 pb-4 pt-2 border-t border-zinc-100 dark:border-zinc-800 grid grid-cols-1 md:grid-cols-3 gap-4 animate-in fade-in slide-in-from-top-2 duration-200">
            {/* Priority Select */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-zinc-500 flex items-center gap-1.5">
                <Flag size={12} /> Priority
              </label>
              <div className="flex gap-2">
                {priorities.map((p) => (
                  <button
                    key={p.value}
                    type="button"
                    onClick={() => setPriority(p.value)}
                    className={`flex-1 py-1.5 text-xs font-medium rounded-lg border-2 transition-all ${
                      priority === p.value
                        ? `${p.color} border-transparent text-white shadow-sm`
                        : "border-zinc-100 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:border-zinc-200 dark:hover:border-zinc-700"
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Category Select */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-zinc-500 flex items-center gap-1.5">
                <Tag size={12} /> Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-1.5 bg-zinc-50 dark:bg-zinc-800 border-2 border-transparent focus:border-zinc-200 dark:focus:border-zinc-700 rounded-lg outline-none text-xs font-medium text-zinc-700 dark:text-zinc-300 transition-all appearance-none cursor-pointer"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            {/* Due Date */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-zinc-500 flex items-center gap-1.5">
                <Calendar size={12} /> Due Date
              </label>
              <input
                type="datetime-local"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full px-3 py-1.5 bg-zinc-50 dark:bg-zinc-800 border-2 border-transparent focus:border-zinc-200 dark:focus:border-zinc-700 rounded-lg outline-none text-xs font-medium text-zinc-700 dark:text-zinc-300 transition-all cursor-pointer"
              />
            </div>
          </div>
        )}
      </form>
    </div>
  );
};
