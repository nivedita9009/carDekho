import { useParams, Link } from "react-router-dom";
import { Fuel, Gauge, ShieldCheck, Users, Bookmark, BookmarkCheck, Star, Cog } from "lucide-react";
import { useCarDetail, useAddShortlist, useShortlist } from "../hooks/useCars.js";
import { LineSkeleton } from "../components/Skeletons.jsx";
import CarCard from "../components/CarCard.jsx";

export default function CarDetail() {
  const { id } = useParams();
  const { data, isLoading } = useCarDetail(id);
  const addMutation = useAddShortlist();
  const { data: shortlistRes } = useShortlist();
  const shortlistedIds = new Set((shortlistRes?.data || []).map((s) => s.car._id));

  if (isLoading) {
    return (
      <div className="glass-card space-y-4 p-8">
        <LineSkeleton className="w-1/3" />
        <LineSkeleton className="h-60 w-full" />
        <LineSkeleton className="w-1/2" />
      </div>
    );
  }

  const { car, similarCars } = data?.data || {};
  if (!car) return null;

  const isShortlisted = shortlistedIds.has(car._id);

  return (
    <div className="animate-fadeIn space-y-8">
      <div className="glass-card overflow-hidden">
        <div className="grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-2">
          <div className="h-64 rounded-2xl bg-gradient-to-br from-brand-100 to-brand-300 dark:from-slate-800 dark:to-slate-700 grid place-items-center">
            <span className="text-6xl font-black text-brand-500/40 dark:text-brand-300/30">
              {car.make[0]}{car.model[0]}
            </span>
          </div>

          <div>
            <p className="text-sm font-medium text-brand-500">{car.make}</p>
            <h1 className="text-3xl font-bold">{car.model}</h1>
            <p className="mb-3 text-slate-500 dark:text-slate-400">{car.variant}</p>
            <p className="mb-4 text-2xl font-extrabold text-brand-600 dark:text-brand-300">
              ₹{car.price.min}L – ₹{car.price.max}L
            </p>

            <div className="mb-6 grid grid-cols-2 gap-3 text-sm">
              <Spec icon={Fuel} label="Fuel" value={car.fuelType} />
              <Spec icon={Cog} label="Transmission" value={car.transmission} />
              <Spec icon={Gauge} label="Mileage" value={`${car.mileage} ${car.mileageUnit}`} />
              <Spec icon={ShieldCheck} label="Safety" value={`${car.safetyRating}/5`} />
              <Spec icon={Users} label="Seats" value={car.seatingCapacity} />
              <Spec icon={Star} label="Rating" value={`${car.avgRating}/5`} />
            </div>

            <button
              onClick={() => addMutation.mutate({ carId: car._id })}
              className={isShortlisted ? "btn-secondary" : "btn-primary"}
            >
              {isShortlisted ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
              {isShortlisted ? "Shortlisted" : "Add to Shortlist"}
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="glass-card p-6">
          <h2 className="mb-3 font-bold">Engine & Performance</h2>
          <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
            <li>Displacement: {car.engine?.displacement}</li>
            <li>Power: {car.engine?.power}</li>
            <li>Torque: {car.engine?.torque}</li>
            <li>Body Type: {car.bodyType}</li>
          </ul>
        </div>

        <div className="glass-card p-6">
          <h2 className="mb-3 font-bold">Features</h2>
          <div className="flex flex-wrap gap-2">
            {car.features.map((f) => (
              <span key={f} className="chip chip-inactive !cursor-default">{f}</span>
            ))}
          </div>
        </div>

        <div className="glass-card p-6">
          <h2 className="mb-3 font-bold text-emerald-600 dark:text-emerald-400">Pros</h2>
          <ul className="space-y-1 text-sm text-slate-600 dark:text-slate-300">
            {car.pros.map((p, i) => <li key={i}>• {p}</li>)}
          </ul>
        </div>

        <div className="glass-card p-6">
          <h2 className="mb-3 font-bold text-rose-600 dark:text-rose-400">Cons</h2>
          <ul className="space-y-1 text-sm text-slate-600 dark:text-slate-300">
            {car.cons.map((c, i) => <li key={i}>• {c}</li>)}
          </ul>
        </div>
      </div>

      <div className="glass-card p-6">
        <h2 className="mb-4 font-bold">User Reviews</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {car.reviews.map((r, i) => (
            <div key={i} className="rounded-xl border border-slate-200 dark:border-slate-700 p-4">
              <div className="mb-1 flex items-center justify-between">
                <p className="font-semibold text-sm">{r.author}</p>
                <div className="flex items-center gap-0.5 text-amber-500">
                  {Array.from({ length: r.rating }).map((_, j) => <Star key={j} size={12} fill="currentColor" />)}
                </div>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300">{r.comment}</p>
            </div>
          ))}
        </div>
      </div>

      {similarCars?.length > 0 && (
        <div>
          <h2 className="mb-4 text-xl font-bold">Similar Cars</h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {similarCars.map((c) => <CarCard key={c._id} car={c} />)}
          </div>
        </div>
      )}
    </div>
  );
}

function Spec({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-2">
      <Icon size={16} className="text-brand-500" />
      <div>
        <p className="text-xs text-slate-400">{label}</p>
        <p className="font-semibold">{value}</p>
      </div>
    </div>
  );
}
