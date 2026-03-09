import { useState } from "react";
import Header       from "./Header";
import AddTaskInput from "./AddTaskInput";
import FilterBar    from "./FilterBar";
import TaskList     from "./TaskList";
import Footer       from "./Footer";

function TodoApp() {
  const [tasks, setTasks] = useState([
  ]);
 
  const [filter, setFilter] = useState("Toutes");

  const addTask    = (text) =>
    setTasks((prev) => [{ id: Date.now(), text, done: false }, ...prev ]);

  const toggleTask = (id) =>
    setTasks((prev) =>
      prev.map((t) => t.id === id ? { ...t, done: !t.done } : t)
    );

  const deleteTask = (id) =>
    setTasks((prev) => prev.filter((t) => t.id !== id));

  return (
    <div className="flex items-center justify-center min-h-screen bg-blue-900 p-4">
  <div className="bg-white rounded-3xl shadow-2xl p-10 w-full max-w-xl">


    {/* Contenu de la To-Do List */}
    <Header remaining={tasks.filter((t) => !t.done).length} />
    <AddTaskInput onAdd={addTask} />
    <FilterBar current={filter} onChange={setFilter} />
    <TaskList
      tasks={tasks}
      filter={filter}
      onToggle={toggleTask}
      onDelete={deleteTask}
    />
    <Footer tasks={tasks} />
  </div>
</div>

  


  );
}

export default TodoApp;