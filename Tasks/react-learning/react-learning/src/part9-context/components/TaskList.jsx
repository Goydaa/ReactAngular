import { useTasks, useTasksDispatch } from '../hooks';

function TaskList() {
  const tasks = useTasks();
  const dispatch = useTasksDispatch();

  if (tasks.length === 0) return <p style={{ color: '#999' }}>Задач нет</p>;

  return (
    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
      {tasks.map((task) => (
        <li key={task.id} style={{ display: 'flex', gap: 8, padding: '8px 0' }}>
          <input type="checkbox" checked={task.done} onChange={() => dispatch({ type: 'TOGGLE', payload: task.id })} />
          <span style={{ flex: 1, textDecoration: task.done ? 'line-through' : 'none' }}>{task.text}</span>
          <button onClick={() => dispatch({ type: 'DELETE', payload: task.id })}>✕</button>
        </li>
      ))}
    </ul>
  );
}

export default TaskList;
