const FILTERS = ["all", "active", "completed"];

export default function TodoFilters({ current, onChange }) {
  return (
    <div className="flex gap-1 mb-4 p-1 bg-slate-100 rounded-xl">
      {FILTERS.map((f) => (
        <button
          key={f}
          onClick={() => onChange(f)}
          className={`flex-1 py-1.5 text-sm font-medium rounded-lg capitalize transition-all duration-200
            focus:outline-none focus:ring-2 focus:ring-violet-400
            ${
              current === f
                ? "bg-white text-violet-600 shadow-sm"
                : "text-slate-500 hover:text-slate-700"
            }`}
        >
          {f}
        </button>
      ))}
    </div>
  );
}
