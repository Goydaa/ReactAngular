import { Link, useNavigate, useParams } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { getTask, type ApiTask } from '../api/tasks';

export default function TaskDetailPage() {
  const { id } = useParams<{ id: string }>(); // id: string | undefined
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data, isLoading, isError } = useQuery({
    queryKey: ['tasks', id],
    queryFn: () => getTask(id!), // ! — id из useParams опционален, но enabled ниже гарантирует его наличие
    enabled: !!id,
    retry: false,
    // Берём данные из кэша списка — страница открывается мгновенно (и работает для созданных локально задач)
    initialData: () => queryClient.getQueryData<ApiTask[]>(['tasks'])?.find((t) => t.id === Number(id)),
  });

  if (isLoading) return <p>Загрузка...</p>;
  if (isError || !data) {
    return (
      <div>
        <p>Задача не найдена</p>
        <Link to="/tasks">← К списку</Link>
      </div>
    );
  }

  return (
    <div>
      <button onClick={() => navigate(-1)}>← Назад</button>{' '}
      <Link to="/tasks">К списку</Link>
      <h1>{data.title}</h1>
      {data.body && <p>{data.body}</p>}
      <p>Статус: {data.completed ? '✅ выполнена' : '⏳ активна'}</p>
      <p style={{ color: '#888', fontSize: 13 }}>Автор: userId {data.userId}</p>
    </div>
  );
}
