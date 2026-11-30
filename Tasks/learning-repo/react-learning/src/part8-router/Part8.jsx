import { NavLink, Outlet, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import UsersList from './pages/UsersList';
import UserProfile from './pages/UserProfile';
import PostsList from './pages/PostsList';
import PostPage from './pages/PostPage';
import Admin from './pages/Admin';
import NotFound from './pages/NotFound';
import ProtectedRoute from './ProtectedRoute';

// Layout-route: общая шапка + <Outlet /> для дочернего маршрута
function Layout() {
  const linkStyle = ({ isActive }) => ({
    fontWeight: isActive ? 'bold' : 'normal',
    color: isActive ? '#3b82f6' : '#374151',
    textDecoration: 'none',
    padding: '8px 12px',
  });

  return (
    <div style={{ maxWidth: 760, margin: '0 auto', padding: 24 }}>
      <nav style={{ display: 'flex', gap: 4, flexWrap: 'wrap', padding: 8, borderBottom: '1px solid #ddd', marginBottom: 16, background: 'white', borderRadius: 8 }}>
        <NavLink to="/part8" end style={linkStyle}>Главная</NavLink>
        <NavLink to="/part8/posts" style={linkStyle}>Блог</NavLink>
        <NavLink to="/part8/users" style={linkStyle}>Пользователи</NavLink>
        <NavLink to="/part8/about" style={linkStyle}>О нас</NavLink>
        <NavLink to="/part8/admin" style={linkStyle}>Админка 🔐</NavLink>
      </nav>
      <Outlet />
    </div>
  );
}

// Пути вложены: полный адрес = /part8 + путь ниже
function Part8() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="posts" element={<PostsList />} />
        <Route path="posts/:postId" element={<PostPage />} />
        <Route path="users" element={<UsersList />} />
        <Route path="users/:userId" element={<UserProfile />} />
        <Route path="admin" element={<ProtectedRoute><Admin /></ProtectedRoute>} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default Part8;
