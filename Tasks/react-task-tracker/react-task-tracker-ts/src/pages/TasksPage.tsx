import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getTasks, createTask, type ApiTask } from '../api/tasks';
import TaskCard from '../components/TaskCard';
import TaskForm from '../components/TaskForm';
import EmptyState from '../components/EmptyState';
import { useFavorites } from '../context/FavoritesContext';
import { useDebounce } from '../hooks/useDebounce';
import type { TaskFormValues } from '../schemas/taskSchema';

type Filter = 'all' | 'favorites';

export default function TasksPage() {
  const queryClient = useQueryClient();
  const { favorites } = useFavorites();

  // Задание 1.1: фильтр хранится в URL (?filter=favorites) — ссылкой можно поделиться
  const [searchParams, setSearchParams] = useSearchParams();
  const filter: Filter = searchParams.get('filter') === 'favorites' ? 'favorites' : 'all';

  function changeFilter(next: Filter) {
    if (next === 'all') setSearchParams({});
    else setSearchParams({ filter: next });
  }

  // Часть 2, вариант А: поиск с debounce
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 300);

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['tasks'],
    queryFn: getTasks,
  });

  // jsonplaceholder НЕ сохраняет созданные данные — поэтому добавляем задачу в кэш вручную.
  // Локальный id (Date.now()), т.к. сервер всегда возвращает один и тот же id.
  const mutation = useMutation({
    mutationFn: (values: TaskFormValues) =>
      createTask({ title: values.title, body: values.body, userId: values.userId, completed: false }),
    onSuccess: (created) => {
      queryClient.setQueryData<ApiTask[]>(['tasks'], (old = []) => [...old, { ...created, id: Date.now() }]);
    },
  });

  // useMemo: фильтр по избранному + поиск + сортировка. Пересчёт только при смене входных данных.
  const visible = useMemo(() => {
    if (!data) return [];
    const q = debouncedSearch.trim().toLowerCase();
    return data
      .filter((t) => filter === 'all' || favorites.includes(t.id))
      .filter((t) => t.title.toLowerCase().includes(q))
      .sort((a, b) => a.id - b.id);
  }, [data, filter, favorites, debouncedSearch]);

  if (isLoading) return <p>Загрузка...</p>;
  if (isError) {
    return (
      <div>
        <p style={{ color: 'red' }}>Ошибка: {error.message}</p>
        <button onClick={() => refetch()}>Повторить</button>
      </div>
    );
  }

  // Задание 1.3: выбираем, какое пустое состояние показать
  function renderEmpty() {
    if (!data || data.length === 0) {
      return <EmptyState title="Задач пока нет. Создай первую!" />;
    }
    if (filter === 'favorites' && favorites.length === 0) {
      return <EmptyState title="Ты пока ничего не добавил в избранное ⭐" hint="Нажми на звёздочку рядом с задачей" />;
    }
    return <EmptyState title="Ничего не найдено" hint="Измени поиск или фильтр" />;
  }

  const filterButton = (value: Filter, label: string) => (
    <button
      onClick={() => changeFilter(value)}
      style={{
        padding: '6px 12px', borderRadius: 8, border: '1px solid #ddd', cursor: 'pointer',
        background: filter === value ? '#3b82f6' : 'white', color: filter === value ? 'white' : '#374151',
      }}
    >
      {label}
    </button>
  );

  return (
    <div>
      <h1>Задачи</h1>

      <TaskForm onSubmit={async (values) => { await mutation.mutateAsync(values); }} />

      <div style={{ display: 'flex', gap: 8, margin: '20px 0 12px', flexWrap: 'wrap' }}>
        {filterButton('all', 'Все')}
        {filterButton('favorites', `Избранные (${favorites.length})`)}
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="🔍 Поиск по названию"
          style={{ flex: 1, minWidth: 160, padding: 8 }}
        />
      </div>

      {visible.length === 0 ? (
        renderEmpty()
      ) : (
        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {visible.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </ul>
      )}
    </div>
  );
}
