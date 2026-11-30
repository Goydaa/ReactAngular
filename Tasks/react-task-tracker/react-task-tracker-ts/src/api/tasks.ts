const BASE = 'https://jsonplaceholder.typicode.com';

// Тип «сырого» ответа API (jsonplaceholder /todos).
// body у /todos нет, поэтому поле необязательное.
export interface ApiTask {
  userId: number;
  id: number;
  title: string;
  body?: string;
  completed?: boolean;
}

// Универсальная обёртка: проверка res.ok + парсинг JSON + типизированный ответ.
// Generic <T> — вызывающий указывает, что ожидает получить.
async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const { headers, ...rest } = options;

  const res = await fetch(`${BASE}${path}`, {
    ...rest,
    headers: {
      'Content-Type': 'application/json',
      ...(headers as Record<string, string> | undefined),
    },
  });

  if (!res.ok) {
    let message = `HTTP ${res.status}`;
    try {
      const body = await res.json();
      if (body?.message) message = body.message;
    } catch {
      /* тело не JSON — оставляем HTTP-статус */
    }
    throw new Error(message);
  }

  if (res.status === 204) return null as T;
  return res.json() as Promise<T>;
}

export function getTasks(): Promise<ApiTask[]> {
  return request<ApiTask[]>('/todos?_limit=20');
}

export function getTask(id: string): Promise<ApiTask> {
  return request<ApiTask>(`/todos/${id}`);
}

// Omit<ApiTask, 'id'> — «всё, кроме id» (его генерирует сервер)
export function createTask(data: Omit<ApiTask, 'id'>): Promise<ApiTask> {
  return request<ApiTask>('/todos', { method: 'POST', body: JSON.stringify(data) });
}

export function updateTask({ id, ...data }: ApiTask): Promise<ApiTask> {
  return request<ApiTask>(`/todos/${id}`, { method: 'PUT', body: JSON.stringify(data) });
}

export function deleteTask(id: number): Promise<void> {
  return request<void>(`/todos/${id}`, { method: 'DELETE' });
}
