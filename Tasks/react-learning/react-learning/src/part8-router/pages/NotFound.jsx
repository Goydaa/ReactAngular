import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div style={{ textAlign: 'center', padding: 40 }}>
      <h1>404</h1>
      <p>Страница не найдена</p>
      <Link to="/part8">На главную раздела</Link>
    </div>
  );
}
export default NotFound;
