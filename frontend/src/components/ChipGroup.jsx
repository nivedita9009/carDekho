import clsx from "clsx";

export default function ChipGroup({ options, value, onChange, multi = true }) {
  const toggle = (opt) => {
    if (multi) {
      const arr = value || [];
      onChange(arr.includes(opt) ? arr.filter((v) => v !== opt) : [...arr, opt]);
    } else {
      onChange(value === opt ? null : opt);
    }
  };

  const isActive = (opt) => (multi ? (value || []).includes(opt) : value === opt);

  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => (
        <button
          type="button"
          key={opt}
          onClick={() => toggle(opt)}
          className={clsx("chip", isActive(opt) ? "chip-active" : "chip-inactive")}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}
