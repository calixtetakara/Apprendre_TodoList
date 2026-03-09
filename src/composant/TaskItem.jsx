function TaskItem({ task, onToggle, onDelete }) {
  return (
    <div className={`flex items-center gap-3 p-4 rounded-xl border-2 transition
      ${task.done ? "bg-red-50 border-gray-200" : "bg-white border-purple-100"}`}
    >
      {/* Checkbox */}
      <div
        onClick={() => onToggle(task.id)}
        className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center cursor-pointer transition
          ${task.done
            ? "bg-purple-500 border-purple-500"
            : "border-purple-300 hover:border-purple-500"
          }`}
      >
        {task.done && (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-label="Marquer la tâche comme terminée">
            <path d="M2 6L5 9L10 3" stroke="white" strokeWidth="2.2"
              strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </div>

      {/* Texte */}
      <span className={`flex-1 text-sm transition
        ${task.done ? "line-through text-gray-400" : "text-gray-700"}`}
      >
        {task.text}
      </span>

      {/* Supprimer */}
      <button
        onClick={() => onDelete(task.id)}
        className="text-gray-300 hover:text-red-400 text-lg font-bold transition"
      >
        ✕
      </button>
    </div>
  );
}

export default TaskItem;