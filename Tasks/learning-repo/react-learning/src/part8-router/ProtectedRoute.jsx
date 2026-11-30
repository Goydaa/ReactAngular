import { Navigate } from 'react-router-dom';

// Упражнение 3 (ч.8): защищённый маршрут. Переменная захардкожена по условию задачи.
// Поставьте true — и /part8/admin откроется; false — редирект на главную раздела.
const IS_ADMIN = false;

function ProtectedRoute({ children }) {
  if (!IS_ADMIN) {
    // replace — чтобы кнопка «Назад» не возвращала на запрещённую страницу
    return <Navigate to="/part8" replace />;
  }
  return children;
}

export default ProtectedRoute;
