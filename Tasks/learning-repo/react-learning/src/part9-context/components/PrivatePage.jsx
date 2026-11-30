import { Link } from 'react-router-dom';
import { useAuth } from '../hooks';

function PrivatePage() {
  const { user, logout } = useAuth();
  return (
    <div style={{ maxWidth: 560, margin: '0 auto', padding: 24 }}>
      <h1>🔐 Приватная страница</h1>
      <p>Привет, <b>{user.name}</b>! Сюда пускают только авторизованных.</p>
      <button onClick={logout}>Выйти (вас перекинет назад)</button>{' '}
      <Link to="/part9">← Назад</Link>
    </div>
  );
}

export default PrivatePage;
