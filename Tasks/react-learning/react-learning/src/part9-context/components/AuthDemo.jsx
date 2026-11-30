import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks';

function AuthDemo() {
  const { user, login, logout } = useAuth();
  const [name, setName] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (name.trim()) {
      login(name.trim());
      setName('');
    }
  }

  if (user) {
    return (
      <div>
        <p>Вы вошли как <b>{user.name}</b></p>
        <p><Link to="/part9/private">Открыть приватную страницу →</Link></p>
        <button onClick={logout}>Выйти</button>
      </div>
    );
  }

  return (
    <div>
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 8 }}>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Ваше имя" style={{ padding: 8 }} />
        <button type="submit" disabled={!name.trim()}>Войти</button>
      </form>
      <p style={{ color: '#64748b', fontSize: 13 }}>
        Без входа приватная страница (<code>/part9/private</code>) перенаправит назад сюда.
      </p>
    </div>
  );
}

export default AuthDemo;
