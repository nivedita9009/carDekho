import { SearchX } from "lucide-react";

export default function EmptyState({
  icon: Icon = SearchX,
  title = "Nothing here yet",
  description = "Try adjusting your filters or search.",
  action = null,
}) {
  return (
    <div className="glass-card flex flex-col items-center gap-3 px-6 py-16 text-center animate-fadeIn">
      <div className="grid h-14 w-14 place-items-center rounded-full bg-brand-500/10 text-brand-500">
        <Icon size={28} />
      </div>
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="max-w-sm text-sm text-slate-500 dark:text-slate-400">{description}</p>
      {action}
    </div>
  );
}
