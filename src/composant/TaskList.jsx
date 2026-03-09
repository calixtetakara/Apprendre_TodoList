import { useMemo } from "react";
import TaskItem from "./TaskItem";

function TaskList({ tasks, filter, onToggle, onDelete }){
  const filtered = useMemo(() => {
    if (filter === "Actives")   return tasks.filter((t) => !t.done);
    if (filter === "Terminées") return tasks.filter((t) => t.done);
    return tasks;
  }, [tasks, filter]);

  if (filtered.length === 0) {
    return (
      <p className="text-center text-gray-400 py-10 text-sm">
        {filter === "Terminées" ? "Aucune tâche terminée " : "Aucune tâche ici"}
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {filtered.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default TaskList;