import { Link } from 'react-router-dom';

export default function AboutPage() {
  return (
    <div>
      <h1>О приложении</h1>
      <p>
        Это учебное приложение-планировщик задач на React. Здесь можно добавлять
        задачи, отмечать выполненные и удалять ненужные.
      </p>
      <Link to="/">← Вернуться к задачам</Link>
    </div>
  );
}
