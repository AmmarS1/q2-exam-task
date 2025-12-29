import TaskItem from "./TaskItem";

export default function TaskList({ tasks, onToggle, onDelete, onUpdate }) {
  if (!tasks.length) {
    return <p className="empty">No tasks match your current filters/search.</p>;
  }

  return (
    <ul className="list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
          onUpdate={onUpdate}
        />
      ))}
    </ul>
  );
}
