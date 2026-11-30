import { Navigate, Route, Routes } from 'react-router-dom';
import { TasksProvider } from './context/TasksContext';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import RequireAuth from './components/RequireAuth';
import PrivatePage from './components/PrivatePage';
import Part9Main from './Part9Main';

// Все провайдеры оборачивают маршруты части 9.
function Part9() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <CartProvider>
          <TasksProvider>
            <Routes>
              <Route index element={<Part9Main />} />
              <Route path="private" element={<RequireAuth><PrivatePage /></RequireAuth>} />
              <Route path="*" element={<Navigate to="/part9" replace />} />
            </Routes>
          </TasksProvider>
        </CartProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default Part9;
