import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getTasks } from '../api/tasks';
import { useFavorites } from '../context/FavoritesContext';

export default function HomePage() {
  const { favorites } = useFavorites();
  // Тот же queryKey, что и на странице задач → данные берутся из кэша, без повторного запроса
  const { data, isLoading } = useQuery({ queryKey: ['tasks'], queryFn: getTasks });

  const total = data?.length ?? 0;
  const done = data?.filter((t) => t.completed).length ?? 0;

  return (
    <div>
      <h1>📋 Трекер задач</h1>
      {isLoading ? (
        <p>Загрузка статистики...</p>
      ) : (
        <p>Всего: {total} · Выполнено: {done} · Активных: {total - done} · В избранном: {favorites.length}</p>
      )}
      <Link to="/tasks">Перейти к задачам →</Link>
    </div>
  );
}
