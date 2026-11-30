import { createContext, useEffect, useReducer } from 'react';

// ===== Reducer: вся логика изменения состояния в одном месте =====
function tasksReducer(state, action) {
  switch (action.type) {
    case 'ADD':
      return [action.payload, ...state];                       // новые сверху
    case 'TOGGLE':
      return state.map((t) => (t.id === action.payload ? { ...t, done: !t.done } : t));
    case 'DELETE':
      return state.filter((t) => t.id !== action.payload);
    default:
      throw new Error(`Unknown action: ${action.type}`);
  }
}

// ===== Два контекста: данные и dispatch (dispatch стабилен, не вызывает лишних рендеров) =====
export const TasksContext = createContext(null);
export const TasksDispatchContext = createContext(null);

const STORAGE_KEY = 'tasks-context:v1';

export function TasksProvider({ children }) {
  // Ленивая инициализация из localStorage
  const [tasks, dispatch] = useReducer(tasksReducer, [], () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (err) {
      console.warn('Не удалось сохранить задачи', err);
    }
  }, [tasks]);

  return (
    <TasksContext.Provider value={tasks}>
      <TasksDispatchContext.Provider value={dispatch}>{children}</TasksDispatchContext.Provider>
    </TasksContext.Provider>
  );
}
