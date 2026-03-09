const FILTERS = ["Toutes", "Actives", "Terminées"];

function FilterBar({ current, onChange }) {
  return (
    <div className="flex gap-2 mb-6 bg-gray-100 rounded-xl p-1">
      {FILTERS.map((f) => (
        <button
          key={f}
          onClick={() => onChange(f)}
          className={`flex-1 py-2 rounded-lg text-sm font-semibold transition
            ${current === f
              ? "text-blue"
              : "text-gray-500 hover:text-purple-500"
            }`}
        >
          {f}
        </button>
      ))}
    </div>
  );
}

export default FilterBar;