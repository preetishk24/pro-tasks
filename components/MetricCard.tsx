import { LucideIcon } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  description: string;
  color: string;
}

export const MetricCard = ({ title, value, icon: Icon, description, color }: MetricCardProps) => {
  return (
    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 rounded-3xl hover:shadow-xl hover:border-zinc-300 dark:hover:border-zinc-700 transition-all group">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-2xl ${color} bg-opacity-10 transition-transform group-hover:scale-110`}>
          <Icon className={color.replace('bg-', 'text-')} size={24} />
        </div>
      </div>
      <div>
        <h3 className="text-zinc-500 dark:text-zinc-400 text-sm font-bold uppercase tracking-wider mb-1">{title}</h3>
        <p className="text-3xl font-black text-zinc-900 dark:text-zinc-100">{value}</p>
        <p className="text-xs text-zinc-400 mt-2 font-medium">{description}</p>
      </div>
    </div>
  );
};
