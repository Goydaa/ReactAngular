import { Link } from 'react-router-dom';

function Home() {
  return (
    <div>
      <h1>Главная</h1>
      <p>Добро пожаловать! Это демо роутинга (часть 8).</p>
      <p><Link to="/part8/users">Пользователи →</Link> · <Link to="/part8/posts">Блог →</Link></p>
    </div>
  );
}
export default Home;
