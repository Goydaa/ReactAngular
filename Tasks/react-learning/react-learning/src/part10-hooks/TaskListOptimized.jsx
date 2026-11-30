import { useMemo, useState } from 'react';
import { useTasks } from '../part9-context/hooks';
import TaskItem from './TaskItem';

const filters = [
  { key: 'all', label: 'Все' },
  { key: 'active', label: 'Активные' },
  { key: 'done', label: 'Выполненные' },
];

function TaskListOptimized() {
  const tasks = useTasks();
  const [filter, setFilter] = useState('all');

  // useMemo: фильтрация пересчитывается ТОЛЬКО при изменении tasks или filter
  const visibleTasks = useMemo(() => {
    console.log('пересчёт фильтрации');
    if (filter === 'active') return tasks.filter((t) => !t.done);
    if (filter === 'done') return tasks.filter((t) => t.done);
    return tasks;
  }, [tasks, filter]);

  return (
    <div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        {filters.map((f) => (
          <button key={f.key} onClick={() => setFilter(f.key)} style={{ fontWeight: filter === f.key ? 'bold' : 'normal' }}>
            {f.label}
          </button>
        ))}
      </div>

      {visibleTasks.length === 0 ? (
        <p style={{ color: '#999' }}>Пусто</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {visibleTasks.map((task) => <TaskItem key={task.id} task={task} />)}
        </ul>
      )}
    </div>
  );
}

export default TaskListOptimized;
