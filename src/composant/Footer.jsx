function Footer({ tasks }) {
  if (tasks.length === 0) return null;

  const doneCount = tasks.filter((t) => t.done).length;

  return (
    <div className="mt-6 pt-4 border-t-2 border-gray-100 flex justify-between items-center">
      <span className="text-xs text-gray-400">
        {doneCount} / {tasks.length} terminées
      </span>
      <div className="flex gap-1">
        {tasks.map((t) => (
          <div
            key={t.id}
            className={`w-2 h-2 rounded-full transition
              ${t.done ? "bg-purple-500" : "bg-gray-200"}`}
          />
        ))}
      </div>
    </div>
  );
}

export default Footer;