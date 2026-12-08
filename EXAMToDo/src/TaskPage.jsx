import { useState } from 'react';
import TaskForm from './TaskForm.jsx';
import TaskList from './TaskList.jsx';

// Мок-данные: 3 задачи при старте
const INITIAL_TASKS = [
  { id: 1, text: 'Изучить React', done: false },
  { id: 2, text: 'Сделать Todo-приложение', done: false },
  { id: 3, text: 'Выпить кофе', done: true },
];

export default function TaskPage() {
  const [tasks, setTasks] = useState(INITIAL_TASKS);

  const addTask = (text) => {
    const newTask = { id: Date.now(), text, done: false };
    setTasks([...tasks, newTask]);
  };

  const toggleTask = (id) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const doneCount = tasks.filter((t) => t.done).length;

  return (
    <div>
      <h1>Мои задачи</h1>
      <TaskForm onAdd={addTask} />
      <p className="counter">Всего: {tasks.length}, выполнено: {doneCount}</p>
      <TaskList tasks={tasks} onToggle={toggleTask} onDelete={deleteTask} />
    </div>
  );
}
