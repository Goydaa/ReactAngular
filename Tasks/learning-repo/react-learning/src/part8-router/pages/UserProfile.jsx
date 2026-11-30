import { Link, useNavigate, useParams } from 'react-router-dom';
import { users } from '../data';
import Breadcrumbs from '../Breadcrumbs';

function UserProfile() {
  const { userId } = useParams(); // всегда строка!
  const navigate = useNavigate();
  const user = users.find((u) => u.id === Number(userId));

  if (!user) {
    return (
      <div>
        <Breadcrumbs items={[{ label: 'Главная', to: '/part8' }, { label: 'Пользователи', to: '/part8/users' }, { label: 'Не найден' }]} />
        <h1>Пользователь не найден</h1>
        <p>ID: {userId}</p>
        <button onClick={() => navigate('/part8/users')}>К списку</button>
      </div>
    );
  }

  return (
    <div>
      <Breadcrumbs items={[{ label: 'Главная', to: '/part8' }, { label: 'Пользователи', to: '/part8/users' }, { label: user.name }]} />
      <h1>{user.name}</h1>
      <p>Email: {user.email}</p>
      <p>Город: {user.city}</p>
      <button onClick={() => navigate(-1)}>← Назад</button>{' '}
      <Link to="/part8/users">Все пользователи</Link>
    </div>
  );
}
export default UserProfile;
