import { useLocation, useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import { CheckCircle2, XCircle, Sparkles, RotateCcw, Bookmark, BookmarkCheck, GitCompare } from "lucide-react";
import ScoreRadar from "../components/ScoreRadar.jsx";
import EmptyState from "../components/EmptyState.jsx";
import { useAddShortlist, useShortlist } from "../hooks/useCars.js";

export default function Recommendations() {
  const location = useLocation();
  const navigate = useNavigate();
  const { results, preferences } = location.state || {};
  const [compareIds, setCompareIds] = useState([]);

  const { data: shortlistRes } = useShortlist();
  const shortlistedIds = new Set((shortlistRes?.data || []).map((s) => s.car._id));
  const addMutation = useAddShortlist();

  if (!results) {
    return (
      <EmptyState
        title="No recommendations yet"
        description="Tell us your preferences first and we'll generate your personalized shortlist."
        action={
          <Link to="/find" className="btn-primary mt-2">
            Start Finding <Sparkles size={16} />
          </Link>
        }
      />
    );
  }

  if (results.length === 0) {
    return (
      <EmptyState
        title="No strong matches found"
        description="Try widening your budget or relaxing a few preferences."
        action={
          <Link to="/find" className="btn-primary mt-2">
            <RotateCcw size={16} /> Adjust Preferences
          </Link>
        }
      />
    );
  }

  const toggleCompare = (car) => {
    setCompareIds((prev) =>
      prev.includes(car._id)
        ? prev.filter((id) => id !== car._id)
        : prev.length < 3
        ? [...prev, car._id]
        : prev
    );
  };

  return (
    <div className="animate-fadeIn">
      <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">Your Top {results.length} Matches</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Ranked by budget fit, safety, mileage, purpose match, reviews, and features.
          </p>
        </div>
        <div className="flex gap-2">
          <Link to="/find" className="btn-secondary text-sm">
            <RotateCcw size={14} /> Refine
          </Link>
          {compareIds.length >= 2 && (
            <button
              onClick={() => navigate("/compare", { state: { carIds: compareIds } })}
              className="btn-primary text-sm"
            >
              <GitCompare size={14} /> Compare ({compareIds.length})
            </button>
          )}
        </div>
      </div>

      <div className="space-y-6">
        {results.map(({ car, score, breakdown, explanation }, idx) => (
          <div key={car._id} className="glass-card overflow-hidden animate-fadeIn" style={{ animationDelay: `${idx * 60}ms` }}>
            <div className="grid grid-cols-1 gap-6 p-6 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <div className="mb-3 flex items-start justify-between gap-3">
                  <div>
                    <div className="mb-1 flex items-center gap-2">
                      <span className="rounded-full bg-brand-500 px-2.5 py-0.5 text-xs font-bold text-white">
                        #{idx + 1}
                      </span>
                      <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                        {score}% Match
                      </span>
                    </div>
                    <h2 className="text-xl font-bold">
                      {car.make} {car.model} <span className="text-slate-400 font-medium">{car.variant}</span>
                    </h2>
                    <p className="text-lg font-bold text-brand-600 dark:text-brand-300">
                      ₹{car.price.min}L – ₹{car.price.max}L
                    </p>
                  </div>
                  <button
                    onClick={() => addMutation.mutate({ carId: car._id })}
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-slate-200 dark:border-slate-700 text-brand-500"
                  >
                    {shortlistedIds.has(car._id) ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
                  </button>
                </div>

                <p className="mb-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {explanation.summary}
                </p>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <p className="mb-1 flex items-center gap-1 text-xs font-bold uppercase tracking-wide text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 size={14} /> Pros
                    </p>
                    <ul className="space-y-1 text-sm text-slate-600 dark:text-slate-300">
                      {explanation.pros.map((p, i) => (
                        <li key={i}>• {p}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="mb-1 flex items-center gap-1 text-xs font-bold uppercase tracking-wide text-rose-600 dark:text-rose-400">
                      <XCircle size={14} /> Cons
                    </p>
                    <ul className="space-y-1 text-sm text-slate-600 dark:text-slate-300">
                      {explanation.cons.map((c, i) => (
                        <li key={i}>• {c}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-semibold">Best for:</span> {explanation.bestFor}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  <Link to={`/cars/${car._id}`} className="btn-secondary text-sm">
                    Full Details
                  </Link>
                  <button
                    onClick={() => toggleCompare(car)}
                    className={`rounded-xl border px-4 py-2 text-sm font-semibold transition ${
                      compareIds.includes(car._id)
                        ? "border-brand-500 bg-brand-500 text-white"
                        : "border-slate-300 dark:border-slate-700"
                    }`}
                  >
                    {compareIds.includes(car._id) ? "Added to Compare" : "Add to Compare"}
                  </button>
                </div>
              </div>

              <div>
                <ScoreRadar breakdown={breakdown} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
