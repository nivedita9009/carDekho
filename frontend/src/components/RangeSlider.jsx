export default function RangeSlider({ min, max, value, onChange, step = 1, formatLabel }) {
  const handleMin = (e) => {
    const v = Math.min(Number(e.target.value), value.max - step);
    onChange({ ...value, min: v });
  };
  const handleMax = (e) => {
    const v = Math.max(Number(e.target.value), value.min + step);
    onChange({ ...value, max: v });
  };

  const minPct = ((value.min - min) / (max - min)) * 100;
  const maxPct = ((value.max - min) / (max - min)) * 100;

  return (
    <div>
      <div className="mb-3 flex items-center justify-between text-sm font-semibold text-brand-600 dark:text-brand-300">
        <span>{formatLabel ? formatLabel(value.min) : value.min}</span>
        <span>{formatLabel ? formatLabel(value.max) : value.max}</span>
      </div>
      <div className="relative h-2 rounded-full bg-slate-200 dark:bg-slate-700">
        <div
          className="absolute h-2 rounded-full bg-brand-500"
          style={{ left: `${minPct}%`, right: `${100 - maxPct}%` }}
        />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value.min}
          onChange={handleMin}
          className="range-thumb pointer-events-none absolute inset-0 w-full appearance-none bg-transparent"
        />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value.max}
          onChange={handleMax}
          className="range-thumb pointer-events-none absolute inset-0 w-full appearance-none bg-transparent"
        />
      </div>
      <style>{`
        .range-thumb::-webkit-slider-thumb {
          pointer-events: auto;
          appearance: none;
          width: 18px;
          height: 18px;
          border-radius: 9999px;
          background: #3d5bff;
          border: 3px solid white;
          box-shadow: 0 2px 6px rgba(0,0,0,0.25);
          cursor: pointer;
        }
        .range-thumb::-moz-range-thumb {
          pointer-events: auto;
          width: 18px;
          height: 18px;
          border-radius: 9999px;
          background: #3d5bff;
          border: 3px solid white;
          box-shadow: 0 2px 6px rgba(0,0,0,0.25);
          cursor: pointer;
        }
      `}</style>
    </div>
  );
}
