import { useNavigate } from "react-router-dom";
import { History, RotateCcw } from "lucide-react";
import { useSearchHistory } from "../hooks/useCars.js";
import { LineSkeleton } from "../components/Skeletons.jsx";
import EmptyState from "../components/EmptyState.jsx";

export default function SearchHistory() {
  const { data, isLoading } = useSearchHistory();
  const navigate = useNavigate();
  const history = data?.data || [];

  if (isLoading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 4 }).map((_, i) => <LineSkeleton key={i} className="h-16 w-full" />)}
      </div>
    );
  }

  if (history.length === 0) {
    return (
      <EmptyState
        icon={History}
        title="No searches yet"
        description="Your recent preference searches will show up here so you can reopen them anytime."
      />
    );
  }

  const reopen = (entry) => {
    navigate("/recommendations", {
      state: {
        preferences: entry.preferences,
        results: entry.resultCarIds.map((car) => ({
          car,
          score: null,
          breakdown: { budget: 0, safety: 0, mileage: 0, purpose: 0, reviews: 0, features: 0 },
          explanation: {
            summary: "Reopened from your search history.",
            pros: car.pros || [],
            cons: car.cons || [],
            bestFor: "—",
          },
        })),
      },
    });
  };

  return (
    <div className="animate-fadeIn">
      <h1 className="mb-6 text-2xl font-bold sm:text-3xl">Recent Searches</h1>
      <div className="space-y-3">
        {history.map((entry) => (
          <div key={entry._id} className="glass-card flex items-center justify-between gap-4 p-5">
            <div>
              <p className="font-semibold">{entry.label || "Search"}</p>
              <p className="text-xs text-slate-400">
                {new Date(entry.createdAt).toLocaleString()} · {entry.resultCarIds?.length || 0} results
              </p>
            </div>
            <button onClick={() => reopen(entry)} className="btn-secondary text-sm">
              <RotateCcw size={14} /> Reopen
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
