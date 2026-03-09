import { useState } from "react";

function AddTaskInput({ onAdd }) {
  const [input, setInput] = useState("");

  const handleAdd = (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setInput("");
  };

  return (
   
      <form className="flex gap-2 mb-6" onSubmit={handleAdd}>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Ajouter une tâche..."
        className="flex-1 border-2 border-gray-200 rounded-xl px-4 py-2 text-sm outline-none focus:border-purple-400 transition"
      />
      <button 
      type="submit"
        className="bg-purple-500 hover:bg-purple-600 text-blue font-bold text-xl px-5 rounded-xl transition"
      >
        Add Task
      </button>
      </form>
  );
}

export default AddTaskInput;