import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks';

// Защищённый маршрут: нет пользователя — редирект назад.
function RequireAuth({ children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/part9" replace />;
  return children;
}

export default RequireAuth;
