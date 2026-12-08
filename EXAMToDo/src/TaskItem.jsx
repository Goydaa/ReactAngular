export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <div className={`task-card ${task.done ? 'done' : ''}`}>
      <span className="task-text">{task.text}</span>
      <div className="task-buttons">
        <button className="btn btn-success" onClick={() => onToggle(task.id)}>
          Выполнено
        </button>
        <button className="btn btn-danger" onClick={() => onDelete(task.id)}>
          Удалить
        </button>
      </div>
    </div>
  );
}
