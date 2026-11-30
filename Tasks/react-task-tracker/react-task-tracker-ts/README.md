# Трекер задач (React 18 + TypeScript) — часть 14

Стек: Vite, React Router v6, Context API, React Hook Form + Zod, TanStack Query, localStorage.

## Запуск
    npm install
    npm run dev       # http://localhost:5173
    npm run build     # tsc + vite build (проверка типов)

## Домашнее задание (часть 14)
| Задание | Где |
|---------|-----|
| 1.1 Фильтр «Все / Избранные» через ?filter=favorites (useSearchParams) | src/pages/TasksPage.tsx |
| 1.2 Кнопка «Очистить избранное» + clearFavorites в контракте контекста | src/components/Layout.tsx, src/context/FavoritesContext.tsx |
| 1.3 Пустые состояния + компонент EmptyState (title: string, hint?: string) | src/components/EmptyState.tsx, TasksPage.tsx |
| Творческое, вариант А: поиск + useDebounce + useMemo | src/hooks/useDebounce.ts, TasksPage.tsx |

## Структура
    src/api/tasks.ts               запросы (generic request<T>)
    src/schemas/taskSchema.ts      Zod-схема → тип формы (z.infer)
    src/hooks/                     useLocalStorage<T>, useDebounce<T>
    src/context/FavoritesContext   избранное (localStorage)
    src/components/                Layout, TaskCard (memo), TaskForm (RHF+Zod), EmptyState
    src/pages/                     Home, Tasks, TaskDetail, NotFound

## Заметки
- jsonplaceholder не сохраняет созданные данные: новая задача добавляется в кэш TanStack Query
  (setQueryData) с локальным id и пропадёт после перезагрузки страницы.
- У /todos нет поля body, поэтому в типе ApiTask оно необязательное.
- Используется HashRouter, чтобы сборка работала на GitHub Pages.
