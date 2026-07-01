import { Link } from "react-router-dom";
import { Fuel, Gauge, ShieldCheck, Users, Bookmark, BookmarkCheck } from "lucide-react";
import clsx from "clsx";

export default function CarCard({ car, score, isShortlisted, onToggleShortlist, compareSelected, onToggleCompare }) {
  return (
    <div className="glass-card group flex flex-col overflow-hidden p-4 transition-transform hover:-translate-y-1 hover:shadow-2xl animate-fadeIn">
      <div className="relative mb-4 h-40 w-full overflow-hidden rounded-xl bg-gradient-to-br from-brand-100 to-brand-300 dark:from-slate-800 dark:to-slate-700 grid place-items-center">
        <span className="text-4xl font-black text-brand-500/40 dark:text-brand-300/30">
          {car.make?.[0]}
          {car.model?.[0]}
        </span>

        {typeof score === "number" && (
          <div className="absolute top-2 left-2 rounded-full bg-brand-500 px-2.5 py-1 text-xs font-bold text-white shadow">
            {score}% Match
          </div>
        )}

        {onToggleShortlist && (
          <button
            onClick={() => onToggleShortlist(car)}
            className="absolute top-2 right-2 grid h-8 w-8 place-items-center rounded-full bg-white/90 dark:bg-slate-900/90 text-brand-500 shadow"
            aria-label="Toggle shortlist"
          >
            {isShortlisted ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
          </button>
        )}
      </div>

      <div className="mb-1 flex items-start justify-between gap-2">
        <div>
          <h3 className="font-bold leading-tight">
            {car.make} {car.model}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">{car.variant}</p>
        </div>
        <p className="whitespace-nowrap font-bold text-brand-600 dark:text-brand-300">
          ₹{car.price?.min}L{car.price?.max !== car.price?.min ? `–${car.price?.max}L` : ""}
        </p>
      </div>

      <div className="mt-2 flex flex-wrap gap-2 text-xs text-slate-600 dark:text-slate-300">
        <span className="chip chip-inactive flex items-center gap-1 !py-1 !px-2">
          <Fuel size={12} /> {car.fuelType}
        </span>
        <span className="chip chip-inactive flex items-center gap-1 !py-1 !px-2">
          <Gauge size={12} /> {car.mileage} {car.mileageUnit}
        </span>
        <span className="chip chip-inactive flex items-center gap-1 !py-1 !px-2">
          <ShieldCheck size={12} /> {car.safetyRating}/5
        </span>
        <span className="chip chip-inactive flex items-center gap-1 !py-1 !px-2">
          <Users size={12} /> {car.seatingCapacity}
        </span>
      </div>

      <div className="mt-4 flex items-center gap-2">
        <Link to={`/cars/${car._id}`} className="btn-secondary flex-1 !py-2 text-sm">
          View Details
        </Link>
        {onToggleCompare && (
          <button
            onClick={() => onToggleCompare(car)}
            className={clsx(
              "rounded-xl border px-3 py-2 text-sm font-semibold transition",
              compareSelected
                ? "border-brand-500 bg-brand-500 text-white"
                : "border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300"
            )}
          >
            {compareSelected ? "Added" : "Compare"}
          </button>
        )}
      </div>
    </div>
  );
}
