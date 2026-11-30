import { Navigate, NavLink, Route, Routes } from 'react-router-dom';
import StudentsApp from './part2-students/StudentsApp';
import Part3 from './part3-usestate/Part3';
import TodoApp from './part4-todo/TodoApp';
import Part5 from './part5-api/Part5';
import Part6 from './part6-forms/Part6';
import Part7 from './part7-storage/Part7';
import Part8 from './part8-router/Part8';
import Part9 from './part9-context/Part9';
import Part10 from './part10-hooks/Part10';

// Навигация по частям курса. Каждая часть — отдельный маршрут (/part2 ... /part10).
const navItems = [
  { to: '/part2', label: '2 Компоненты' },
  { to: '/part3', label: '3 useState' },
  { to: '/part4', label: '4 Todo' },
  { to: '/part5', label: '5 API' },
  { to: '/part6', label: '6 Формы' },
  { to: '/part7', label: '7 localStorage' },
  { to: '/part8', label: '8 Роутинг' },
  { to: '/part9', label: '9 Context' },
  { to: '/part10', label: '10 Хуки' },
];

const linkStyle = ({ isActive }) => ({
  padding: '8px 12px',
  border: '1px solid #ddd',
  borderRadius: 8,
  textDecoration: 'none',
  fontWeight: 600,
  fontSize: 14,
  background: isActive ? '#3b82f6' : 'white',
  color: isActive ? 'white' : '#374151',
});

function App() {
  return (
    <>
      <nav
        style={{
          display: 'flex', gap: 6, flexWrap: 'wrap', padding: '12px 24px',
          background: 'white', borderBottom: '1px solid #e2e8f0',
          position: 'sticky', top: 0, zIndex: 10,
        }}
      >
        {navItems.map((item) => (
          <NavLink key={item.to} to={item.to} style={linkStyle}>{item.label}</NavLink>
        ))}
      </nav>

      <Routes>
        <Route path="/" element={<Navigate to="/part2" replace />} />
        <Route path="/part2" element={<StudentsApp />} />
        <Route path="/part3" element={<Part3 />} />
        <Route path="/part4" element={<TodoApp />} />
        <Route path="/part5" element={<Part5 />} />
        <Route path="/part6" element={<Part6 />} />
        <Route path="/part7" element={<Part7 />} />
        {/* /* — части 8 и 9 имеют собственные вложенные маршруты */}
        <Route path="/part8/*" element={<Part8 />} />
        <Route path="/part9/*" element={<Part9 />} />
        <Route path="/part10" element={<Part10 />} />
        <Route path="*" element={<Navigate to="/part2" replace />} />
      </Routes>
    </>
  );
}

export default App;
