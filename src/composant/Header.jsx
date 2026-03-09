function Header({ remaining }) {
  return (
    <div className="mb-6">
      <h2 className="text-3xl font-bold text-blue-600">
          Ma To-Do List
      </h2>
      <p className="text-gray-400 mt-1 text-sm">
        {remaining === 0
          ? "🎉 Toutes les tâches sont terminées !"
          : `${remaining} tâche${remaining > 1 ? "s" : ""} restante${remaining > 1 ? "s" : ""}`}
      </p>
    </div>
  );
}

export default Header;