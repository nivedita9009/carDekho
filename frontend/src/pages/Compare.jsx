import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { useCompareCars } from "../hooks/useCars.js";
import EmptyState from "../components/EmptyState.jsx";
import CompareBarChart from "../components/CompareBarChart.jsx";

export default function Compare() {
  const location = useLocation();
  const carIds = location.state?.carIds || [];
  const { mutate, data, isPending } = useCompareCars();
  const [triggered, setTriggered] = useState(false);

  useEffect(() => {
    if (carIds.length >= 2 && !triggered) {
      mutate(carIds);
      setTriggered(true);
    }
  }, [carIds, mutate, triggered]);

  if (carIds.length < 2) {
    return (
      <EmptyState
        title="Nothing to compare yet"
        description="Select 2-3 cars from the Browse or Recommendations page and click Compare."
      />
    );
  }

  if (isPending || !data) {
    return <div className="glass-card p-8 text-center text-slate-500">Comparing cars...</div>;
  }

  const { cars, highlights, fields } = data.data;

  const mileageData = cars.map((c) => ({ name: `${c.make} ${c.model}`, value: c.mileage }));
  const safetyData = cars.map((c) => ({ name: `${c.make} ${c.model}`, value: c.safetyRating }));

  return (
    <div className="animate-fadeIn space-y-8">
      <h1 className="text-2xl font-bold sm:text-3xl">Compare Cars</h1>

      <div className="glass-card overflow-x-auto p-4">
        <table className="w-full min-w-[600px] border-collapse text-sm">
          <thead>
            <tr>
              <th className="p-3 text-left text-slate-400">Spec</th>
              {cars.map((c) => (
                <th key={c._id} className="p-3 text-left">
                  <p className="font-bold">{c.make} {c.model}</p>
                  <p className="text-xs font-normal text-slate-400">{c.variant}</p>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <Row label="Price" cars={cars} render={(c) => `₹${c.price.min}L–${c.price.max}L`} highlightKey="price.min" highlights={highlights} />
            <Row label="Mileage" cars={cars} render={(c) => `${c.mileage} ${c.mileageUnit}`} highlightKey="mileage" highlights={highlights} />
            <Row label="Engine" cars={cars} render={(c) => c.engine?.displacement} />
            <Row label="Power" cars={cars} render={(c) => c.engine?.power} />
            <Row label="Safety Rating" cars={cars} render={(c) => `${c.safetyRating}/5`} highlightKey="safetyRating" highlights={highlights} />
            <Row label="Seating" cars={cars} render={(c) => c.seatingCapacity} highlightKey="seatingCapacity" highlights={highlights} />
            <Row label="User Rating" cars={cars} render={(c) => `${c.avgRating}/5`} highlightKey="avgRating" highlights={highlights} />
            <Row label="Fuel" cars={cars} render={(c) => c.fuelType} />
            <Row label="Transmission" cars={cars} render={(c) => c.transmission} />
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="glass-card p-6"><CompareBarChart data={mileageData} dataKey="value" label="Mileage (km/l)" /></div>
        <div className="glass-card p-6"><CompareBarChart data={safetyData} dataKey="value" label="Safety Rating" /></div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {cars.map((c) => (
          <div key={c._id} className="glass-card p-5">
            <h3 className="mb-3 font-bold">{c.make} {c.model}</h3>
            <p className="mb-2 text-xs font-bold uppercase text-emerald-600 dark:text-emerald-400">Pros</p>
            <ul className="mb-3 space-y-1 text-sm text-slate-600 dark:text-slate-300">
              {c.pros.map((p, i) => <li key={i}>• {p}</li>)}
            </ul>
            <p className="mb-2 text-xs font-bold uppercase text-rose-600 dark:text-rose-400">Cons</p>
            <ul className="space-y-1 text-sm text-slate-600 dark:text-slate-300">
              {c.cons.map((cn, i) => <li key={i}>• {cn}</li>)}
            </ul>
          </div>
        ))}
      </div>

      <p className="mt-2 flex items-center gap-1 text-xs text-slate-400">
        <CheckCircle2 size={12} className="text-emerald-500" /> Highlighted cells indicate the best value for that spec.
      </p>
    </div>
  );
}

function Row({ label, cars, render, highlightKey, highlights }) {
  return (
    <tr className="border-t border-slate-200 dark:border-slate-800">
      <td className="p-3 font-medium text-slate-500">{label}</td>
      {cars.map((c, i) => {
        const isBest = highlightKey && highlights[highlightKey]?.[i];
        return (
          <td
            key={c._id}
            className={`p-3 ${isBest ? "rounded-lg bg-emerald-500/10 font-bold text-emerald-600 dark:text-emerald-400" : ""}`}
          >
            {render(c)}
          </td>
        );
      })}
    </tr>
  );
}
