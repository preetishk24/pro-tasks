"use client";

import { useTodoContext } from "../context/TodoContext";
import { MetricCard } from "../components/MetricCard";
import { TodoItem } from "../components/TodoItem";
import { CheckCircle2, Clock, AlertCircle, Calendar } from "lucide-react";
import Link from "next/link";

export default function Dashboard() {
  const { todos, toggleTodo, deleteTodo, editTodo, isLoaded } = useTodoContext();

  if (!isLoaded) return null;

  const total = todos.length;
  const completed = todos.filter((t) => t.completed).length;
  const pending = total - completed;
  const overdue = todos.filter((t) => t.dueDate && new Date(t.dueDate) < new Date() && !t.completed).length;

  const upcomingTasks = todos
    .filter((t) => !t.completed && t.dueDate)
    .sort((a, b) => new Date(a.dueDate!).getTime() - new Date(b.dueDate!).getTime())
    .slice(0, 3);

  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-4xl font-black text-zinc-900 dark:text-white tracking-tight">DASHBOARD</h1>
        <p className="text-zinc-500 dark:text-zinc-400 font-medium mt-2">Welcome back! Here's your productivity overview.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard 
          title="Total Tasks" 
          value={total} 
          icon={Calendar} 
          description="Across all categories" 
          color="bg-zinc-500" 
        />
        <MetricCard 
          title="Completed" 
          value={completed} 
          icon={CheckCircle2} 
          description="Tasks finished so far" 
          color="bg-green-500" 
        />
        <MetricCard 
          title="Pending" 
          value={pending} 
          icon={Clock} 
          description="Awaiting your attention" 
          color="bg-yellow-500" 
        />
        <MetricCard 
          title="Overdue" 
          value={overdue} 
          icon={AlertCircle} 
          description="Needs immediate action" 
          color="bg-red-500" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter">Due Soon</h2>
            <Link href="/tasks" className="text-sm font-bold text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors">
              View All Tasks
            </Link>
          </div>
          <div className="space-y-4">
            {upcomingTasks.length === 0 ? (
              <div className="p-10 border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-3xl text-center text-zinc-400 font-medium">
                No upcoming deadlines.
              </div>
            ) : (
              upcomingTasks.map((todo) => (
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

        <div className="space-y-6">
          <h2 className="text-xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter">Productivity</h2>
          <div className="bg-zinc-900 dark:bg-zinc-100 p-8 rounded-3xl text-white dark:text-zinc-900">
            <p className="text-sm font-bold opacity-60 uppercase tracking-widest mb-2">Daily Progress</p>
            <div className="text-5xl font-black mb-6">
              {total === 0 ? 0 : Math.round((completed / total) * 100)}%
            </div>
            <div className="w-full h-3 bg-white/10 dark:bg-black/10 rounded-full overflow-hidden">
              <div 
                className="h-full bg-white dark:bg-zinc-900 transition-all duration-1000"
                style={{ width: `${total === 0 ? 0 : (completed / total) * 100}%` }}
              />
            </div>
            <p className="text-xs mt-6 font-medium opacity-60">Keep it up! You're doing great today.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
