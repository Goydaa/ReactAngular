import { useEffect, useState } from 'react'

export default function App() {
  const [user, setUser] = useState<string | null>(null)
  const [hello, setHello] = useState('')
  const [username, setUsername] = useState('user')
  const [password, setPassword] = useState('user')
  const [error, setError] = useState('')

  const loadMe = async () => {
    const r = await fetch('/api/auth/me')
    setUser(r.ok ? (await r.json()).name : null)
  }

  useEffect(() => {
    loadMe()
    fetch('/api/hello').then(r => r.json()).then(d => setHello(d.message))
  }, [])

  const login = async () => {
    const r = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    })
    setError(r.ok ? '' : 'Неверный логин или пароль')
    await loadMe()
  }

  const logout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' })
    setUser(null)
  }

  return (
    <div style={{ fontFamily: 'sans-serif', padding: 24 }}>
      <h1>React клиент (корень /)</h1>
      <p>API: {hello}</p>
      <p><a href="/angular/">Перейти в Angular-клиент →</a></p>
      {user ? (
        <>
          <p>Вы вошли как <b>{user}</b></p>
          <button onClick={logout}>Выйти</button>
        </>
      ) : (
        <>
          <input value={username} onChange={e => setUsername(e.target.value)} placeholder="логин" />{' '}
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="пароль" />{' '}
          <button onClick={login}>Войти</button>
          {error && <p style={{ color: 'red' }}>{error}</p>}
        </>
      )}
    </div>
  )
}
