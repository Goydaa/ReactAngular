import { useState } from 'react';
import TodoForm from './components/TodoForm';
import Filters from './components/Filters';
import Toolbar from './components/Toolbar';
import ProgressBar from './components/ProgressBar';
import TodoList from './components/TodoList';

// createdAt нужен для сортировки «по дате добавления»
const initialTodos = [
  { id: 1, text: 'Изучить useState',        done: true,  priority: 'high',   createdAt: 1 },
  { id: 2, text: 'Разобраться со списками', done: false, priority: 'medium', createdAt: 2 },
  { id: 3, text: 'Сделать todo',            done: false, priority: 'low',    createdAt: 3 },
];

function TodoApp() {
  // ---- Состояние ----
  const [todos, setTodos] = useState(initialTodos);
  const [filter, setFilter] = useState('all');                  // 'all' | 'active' | 'done'
  const [priorityFilter, setPriorityFilter] = useState('all');  // 'all' | 'low' | 'medium' | 'high'  (упр. 5)
  const [sortBy, setSortBy] = useState('date');                 // 'date' | 'alpha'                   (упр. 6)
  const [search, setSearch] = useState('');                     //                                    (упр. 7)

  // ---- Колбэки ----
  function addTodo({ text, priority }) {
    const now = Date.now();
    setTodos((prev) => [...prev, { id: now, text, priority, done: false, createdAt: now }]);
  }

  function toggleTodo(id) {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  function deleteTodo(id) {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }

  function editTodo(id, newText) {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, text: newText } : t)));
  }

  function toggleSort() {
    setSortBy((prev) => (prev === 'date' ? 'alpha' : 'date'));
  }

  // Упражнение 10: массовые операции
  function markAll() {
    setTodos((prev) => prev.map((t) => ({ ...t, done: true })));
  }

  function deleteDone() {
    setTodos((prev) => prev.filter((t) => !t.done));
  }

  function clearAll() {
    if (window.confirm('Удалить ВСЕ задачи?')) setTodos([]);
  }

  // ---- Вычисляемые данные (не храним в state) ----
  const doneCount = todos.filter((t) => t.done).length;

  const statusOptions = [
    { key: 'all', label: 'Все', count: todos.length },
    { key: 'active', label: 'Активные', count: todos.length - doneCount },
    { key: 'done', label: 'Выполненные', count: doneCount },
  ];

  const priorityOptions = [
    { key: 'all', label: 'Любой', count: todos.length },
    { key: 'high', label: 'Высокий', count: todos.filter((t) => t.priority === 'high').length },
    { key: 'medium', label: 'Средний', count: todos.filter((t) => t.priority === 'medium').length },
    { key: 'low', label: 'Низкий', count: todos.filter((t) => t.priority === 'low').length },
  ];

  const query = search.trim().toLowerCase();

  // Цепочка: статус → приоритет → поиск → сортировка
  const visibleTodos = todos
    .filter((t) => {
      if (filter === 'active') return !t.done;
      if (filter === 'done') return t.done;
      return true;
    })
    .filter((t) => priorityFilter === 'all' || t.priority === priorityFilter)
    .filter((t) => t.text.toLowerCase().includes(query)) // регистронезависимо; пустой query подходит всем
    .sort((a, b) =>
      sortBy === 'alpha'
        ? a.text.localeCompare(b.text, 'ru')
        : a.createdAt - b.createdAt
    );
  // .filter() уже вернул НОВЫЙ массив, поэтому .sort() не мутирует state

  const isFiltering = filter !== 'all' || priorityFilter !== 'all' || query !== '';
  const emptyText =
    todos.length === 0
      ? 'Задач пока нет. Добавь первую!'
      : isFiltering
        ? 'Ничего не найдено по текущим фильтрам 🔍'
        : 'Здесь пусто 🎉';

  return (
    <div style={{ maxWidth: 620, margin: '0 auto', padding: 24 }}>
      <h1>📝 Todo List</h1>

      <TodoForm onAdd={addTodo} />

      <ProgressBar done={doneCount} total={todos.length} />

      <Filters title="Статус:" options={statusOptions} current={filter} onChange={setFilter} />
      <Filters title="Приоритет:" options={priorityOptions} current={priorityFilter} onChange={setPriorityFilter} />

      <Toolbar
        search={search}
        onSearchChange={setSearch}
        sortBy={sortBy}
        onToggleSort={toggleSort}
        onMarkAll={markAll}
        onDeleteDone={deleteDone}
        onClearAll={clearAll}
        hasActive={todos.length - doneCount > 0}
        hasDone={doneCount > 0}
        hasTodos={todos.length > 0}
      />

      <TodoList
        todos={visibleTodos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
        onEdit={editTodo}
        emptyText={emptyText}
      />
    </div>
  );
}

export default TodoApp;
