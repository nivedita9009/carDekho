import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, SlidersHorizontal, GitCompare } from "lucide-react";
import { useCars, useFilterMeta, useAddShortlist, useShortlist } from "../hooks/useCars.js";
import CarCard from "../components/CarCard.jsx";
import { CardGridSkeleton } from "../components/Skeletons.jsx";
import EmptyState from "../components/EmptyState.jsx";
import ChipGroup from "../components/ChipGroup.jsx";

export default function Browse() {
  const [filters, setFilters] = useState({});
  const [search, setSearch] = useState("");
  const [compareIds, setCompareIds] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const navigate = useNavigate();

  const { data: metaRes } = useFilterMeta();
  const meta = metaRes?.data;

  const params = {
    ...filters,
    search: search || undefined,
    make: filters.make?.length ? filters.make.join(",") : undefined,
    fuelType: filters.fuelType?.length ? filters.fuelType.join(",") : undefined,
    transmission: filters.transmission?.length ? filters.transmission.join(",") : undefined,
  };

  const { data, isLoading } = useCars(params);
  const cars = data?.data || [];

  const { data: shortlistRes } = useShortlist();
  const shortlistedIds = new Set((shortlistRes?.data || []).map((s) => s.car._id));
  const addMutation = useAddShortlist();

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
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold sm:text-3xl">Browse All Cars</h1>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search make or model..."
              className="w-56 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/60 dark:bg-slate-800/60 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-brand-500"
            />
          </div>
          <button onClick={() => setShowFilters((s) => !s)} className="btn-secondary text-sm">
            <SlidersHorizontal size={14} /> Filters
          </button>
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

      {showFilters && meta && (
        <div className="glass-card mb-6 grid grid-cols-1 gap-6 p-6 sm:grid-cols-2 lg:grid-cols-4 animate-fadeIn">
          <div>
            <p className="mb-2 text-sm font-semibold">Brand</p>
            <ChipGroup
              options={meta.makes}
              value={filters.make || []}
              onChange={(make) => setFilters((f) => ({ ...f, make }))}
            />
          </div>
          <div>
            <p className="mb-2 text-sm font-semibold">Fuel Type</p>
            <ChipGroup
              options={meta.fuelTypes}
              value={filters.fuelType || []}
              onChange={(fuelType) => setFilters((f) => ({ ...f, fuelType }))}
            />
          </div>
          <div>
            <p className="mb-2 text-sm font-semibold">Transmission</p>
            <ChipGroup
              options={meta.transmissions}
              value={filters.transmission || []}
              onChange={(transmission) => setFilters((f) => ({ ...f, transmission }))}
            />
          </div>
          <div>
            <p className="mb-2 text-sm font-semibold">Min Safety Rating</p>
            <select
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white/60 dark:bg-slate-800/60 px-3 py-2 text-sm"
              value={filters.minSafety || ""}
              onChange={(e) => setFilters((f) => ({ ...f, minSafety: e.target.value || undefined }))}
            >
              <option value="">Any</option>
              {[3, 4, 5].map((n) => (
                <option key={n} value={n}>{n}+ stars</option>
              ))}
            </select>
          </div>
        </div>
      )}

      {isLoading ? (
        <CardGridSkeleton count={9} />
      ) : cars.length === 0 ? (
        <EmptyState title="No cars match these filters" description="Try loosening a filter or clearing your search." />
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cars.map((car) => (
            <CarCard
              key={car._id}
              car={car}
              isShortlisted={shortlistedIds.has(car._id)}
              onToggleShortlist={(c) => addMutation.mutate({ carId: c._id })}
              compareSelected={compareIds.includes(car._id)}
              onToggleCompare={toggleCompare}
            />
          ))}
        </div>
      )}
    </div>
  );
}
