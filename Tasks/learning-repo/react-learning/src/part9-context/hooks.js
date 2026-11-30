import { useContext } from 'react';
import { TasksContext, TasksDispatchContext } from './context/TasksContext';
import { ThemeContext } from './context/ThemeContext';
import { AuthContext } from './context/AuthContext';
import { CartContext } from './context/CartContext';

// Кастомные хуки: понятная ошибка, если забыли Provider, и один импорт вместо двух.
function useRequired(context, name) {
  const value = useContext(context);
  if (value === null) throw new Error(`${name} must be used within its Provider`);
  return value;
}

export const useTasks = () => useRequired(TasksContext, 'useTasks');
export const useTasksDispatch = () => useRequired(TasksDispatchContext, 'useTasksDispatch');
export const useTheme = () => useRequired(ThemeContext, 'useTheme');
export const useAuth = () => useRequired(AuthContext, 'useAuth');
export const useCart = () => useRequired(CartContext, 'useCart');
