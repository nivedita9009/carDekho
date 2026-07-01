import { Link } from "react-router-dom";
import { Trash2 } from "lucide-react";
import { useShortlist, useRemoveShortlist } from "../hooks/useCars.js";
import { CardGridSkeleton } from "../components/Skeletons.jsx";
import EmptyState from "../components/EmptyState.jsx";

export default function Shortlist() {
  const { data, isLoading } = useShortlist();
  const removeMutation = useRemoveShortlist();
  const items = data?.data || [];

  if (isLoading) return <CardGridSkeleton count={6} />;

  if (items.length === 0) {
    return (
      <EmptyState
        title="Your shortlist is empty"
        description="Bookmark cars from recommendations or the browse page to save them here."
        action={<Link to="/find" className="btn-primary mt-2">Find Cars</Link>}
      />
    );
  }

  return (
    <div className="animate-fadeIn">
      <h1 className="mb-6 text-2xl font-bold sm:text-3xl">My Shortlist</h1>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div key={item._id} className="glass-card p-4">
            <div className="mb-3 h-32 rounded-xl bg-gradient-to-br from-brand-100 to-brand-300 dark:from-slate-800 dark:to-slate-700 grid place-items-center">
              <span className="text-3xl font-black text-brand-500/40">
                {item.car.make[0]}{item.car.model[0]}
              </span>
            </div>
            <h3 className="font-bold">{item.car.make} {item.car.model}</h3>
            <p className="mb-2 text-xs text-slate-500">{item.car.variant}</p>
            <p className="mb-3 font-bold text-brand-600 dark:text-brand-300">
              ₹{item.car.price.min}L–{item.car.price.max}L
            </p>
            <div className="flex gap-2">
              <Link to={`/cars/${item.car._id}`} className="btn-secondary flex-1 !py-2 text-sm">Details</Link>
              <button
                onClick={() => removeMutation.mutate(item._id)}
                className="grid h-10 w-10 place-items-center rounded-xl border border-rose-200 text-rose-500 hover:bg-rose-50 dark:border-rose-900 dark:hover:bg-rose-950"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
