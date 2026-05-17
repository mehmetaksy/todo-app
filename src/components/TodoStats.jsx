export default function TodoStats({ stats, onClearCompleted }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
      {/* Counters */}
      <div className="flex gap-4 text-sm text-slate-500">
        <span>
          <span className="font-semibold text-slate-700">{stats.total}</span>{" "}
          total
        </span>
        <span>
          <span className="font-semibold text-violet-600">{stats.active}</span>{" "}
          active
        </span>
        <span>
          <span className="font-semibold text-emerald-600">
            {stats.completed}
          </span>{" "}
          done
        </span>
      </div>

      {/* Clear completed button — only shown when there are completed tasks */}
      {stats.completed > 0 && (
        <button
          onClick={onClearCompleted}
          className="text-sm text-slate-400 hover:text-red-500 transition-colors duration-200
            underline underline-offset-2 focus:outline-none focus:text-red-500"
        >
          Clear completed
        </button>
      )}
    </div>
  );
}
