import { Routes, Route, Link } from 'react-router-dom';
import TaskPage from './TaskPage.jsx';
import AboutPage from './AboutPage.jsx';

export default function App() {
  return (
    <div className="container">
      <nav className="nav">
        <Link to="/">Задачи</Link>
        <Link to="/about">О приложении</Link>
      </nav>

      <Routes>
        <Route path="/" element={<TaskPage />} />
        <Route path="/about" element={<AboutPage />} />
      </Routes>
    </div>
  );
}
