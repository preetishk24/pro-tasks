"use client";

import { useTodoContext } from "../../context/TodoContext";
import { MetricCard } from "../../components/MetricCard";
import { BarChart3, TrendingUp, Award, Target } from "lucide-react";

export default function ProgressPage() {
  const { todos, isLoaded } = useTodoContext();

  if (!isLoaded) return null;

  const total = todos.length;
  const completed = todos.filter((t) => t.completed).length;
  const completionRate = total === 0 ? 0 : Math.round((completed / total) * 100);

  const categories = ["Personal", "Work", "Shopping", "Health", "Finance"];
  const categoryStats = categories.map((cat) => {
    const catTodos = todos.filter((t) => t.category === cat);
    const catTotal = catTodos.length;
    const catCompleted = catTodos.filter((t) => t.completed).length;
    const rate = catTotal === 0 ? 0 : Math.round((catCompleted / catTotal) * 100);
    return { name: cat, total: catTotal, completed: catCompleted, rate };
  });

  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-4xl font-black text-zinc-900 dark:text-white tracking-tight">PROGRESS</h1>
        <p className="text-zinc-500 dark:text-zinc-400 font-medium mt-2">Analyze your productivity and celebrate your wins.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <MetricCard 
          title="Completion Rate" 
          value={`${completionRate}%`} 
          icon={TrendingUp} 
          description="Average across all tasks" 
          color="bg-indigo-500" 
        />
        <MetricCard 
          title="Milestones" 
          value={Math.floor(completed / 5)} 
          icon={Award} 
          description="Awards for every 5 tasks" 
          color="bg-amber-500" 
        />
        <MetricCard 
          title="Active Streak" 
          value={completed > 0 ? "3 Days" : "0 Days"} 
          icon={Target} 
          description="Consistent productivity" 
          color="bg-rose-500" 
        />
      </div>

      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-8 space-y-8">
        <h2 className="text-xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter flex items-center gap-2">
          <BarChart3 size={20} className="text-indigo-500" />
          Category Performance
        </h2>

        <div className="space-y-6">
          {categoryStats.map((cat) => (
            <div key={cat.name} className="space-y-2">
              <div className="flex justify-between items-end">
                <div>
                  <span className="text-sm font-black text-zinc-900 dark:text-white uppercase tracking-wider">{cat.name}</span>
                  <span className="text-xs text-zinc-400 ml-2 font-bold">{cat.completed} / {cat.total} tasks</span>
                </div>
                <span className="text-sm font-black text-zinc-900 dark:text-white">{cat.rate}%</span>
              </div>
              <div className="w-full h-4 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-indigo-500 transition-all duration-1000 ease-out rounded-full"
                  style={{ width: `${cat.rate}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-zinc-900 dark:bg-zinc-100 rounded-3xl p-10 text-white dark:text-zinc-900 text-center space-y-4">
        <Award size={48} className="mx-auto text-amber-500" />
        <h3 className="text-2xl font-black uppercase tracking-tight">Productivity Pro</h3>
        <p className="max-w-md mx-auto opacity-70 font-medium">
          You are in the top 10% of users this week. Your focus on "Work" tasks has increased your efficiency by 15%.
        </p>
      </div>
    </div>
  );
}
