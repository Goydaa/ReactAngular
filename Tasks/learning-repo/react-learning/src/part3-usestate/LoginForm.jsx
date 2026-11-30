import { useState } from 'react';

// Упражнение 3 (ч.3): форма логина. Кнопка активна, только когда оба поля заполнены.
function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Производное значение — считаем в рендере, отдельно не храним
  const canSubmit = email.trim() !== '' && password.trim() !== '';

  function handleSubmit(e) {
    e.preventDefault(); // без этого страница перезагрузится
    alert(`Вход выполнен: ${email}`);
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 10, maxWidth: 320 }}>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{ padding: 10 }}
      />
      <input
        type="password"
        placeholder="Пароль"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{ padding: 10 }}
      />
      <button type="submit" disabled={!canSubmit} style={{ padding: 10, cursor: 'pointer' }}>
        Войти
      </button>
    </form>
  );
}

export default LoginForm;
