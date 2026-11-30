import { Link, useSearchParams } from 'react-router-dom';
import { users } from '../data';

const cities = ['Москва', 'СПб', 'Казань'];

// Упражнение 4 (ч.8): фильтр ?city=Москва через useSearchParams.
function UsersList() {
  const [searchParams, setSearchParams] = useSearchParams();
  const city = searchParams.get('city') ?? ''; // '' = без фильтра

  const visible = city ? users.filter((u) => u.city === city) : users;

  function setCity(value) {
    // пустое значение — убираем параметр из URL совсем
    if (value) setSearchParams({ city: value });
    else setSearchParams({});
  }

  return (
    <div>
      <h1>Пользователи</h1>

      <div style={{ display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap' }}>
        {['', ...cities].map((c) => (
          <button
            key={c || 'all'}
            onClick={() => setCity(c)}
            style={{
              padding: '6px 12px', borderRadius: 8, border: '1px solid #ddd', cursor: 'pointer',
              background: c === city ? '#3b82f6' : 'white', color: c === city ? 'white' : '#374151',
            }}
          >
            {c || 'Все'}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p>Никого не найдено</p>
      ) : (
        <ul>
          {visible.map((user) => (
            <li key={user.id}>
              <Link to={`/part8/users/${user.id}`}>{user.name}</Link> <span style={{ color: '#888' }}>({user.city})</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
export default UsersList;
