import { memo, useCallback, useRef } from 'react';
import { useTasksDispatch } from '../part9-context/hooks';

// memo: не перерисовывается, если пропс task не изменился (по ссылке).
const TaskItem = memo(function TaskItem({ task }) {
  const dispatch = useTasksDispatch();

  // Счётчик рендеров (ref не вызывает ререндер). В dev StrictMode считает каждый рендер дважды —
  // смотрите на ПРИРОСТ: у «нетронутых» задач его быть не должно.
  const renders = useRef(0);
  renders.current += 1;

  const handleToggle = useCallback(() => dispatch({ type: 'TOGGLE', payload: task.id }), [dispatch, task.id]);
  const handleDelete = useCallback(() => dispatch({ type: 'DELETE', payload: task.id }), [dispatch, task.id]);

  console.log('render TaskItem', task.text);

  return (
    <li style={{ display: 'flex', gap: 8, padding: '8px 0', alignItems: 'center' }}>
      <input type="checkbox" checked={task.done} onChange={handleToggle} />
      <span style={{ flex: 1, textDecoration: task.done ? 'line-through' : 'none' }}>{task.text}</span>
      <small style={{ color: '#94a3b8' }}>рендеров: {renders.current}</small>
      <button onClick={handleDelete}>✕</button>
    </li>
  );
});

export default TaskItem;
