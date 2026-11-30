import { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import StatCard from './components/StatCard';
import StudentList from './components/StudentList';
import { students } from './data/students';

function StudentsApp() {
  const totalStudents = students.length;
  const avgGpa = students.reduce((sum, s) => sum + s.gpa, 0) / totalStudents;
  const youngestAge = Math.min(...students.map((s) => s.age));
  const uniqueCities = new Set(students.map((s) => s.city)).size;

  // Сортировка выбирается через select (useState из части 3)
  const [sortBy, setSortBy] = useState('gpa');

  return (
    <div style={{ maxWidth: 1000, margin: '0 auto', padding: 24 }}>
      <Header />

      <div style={{ display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap' }}>
        <StatCard icon="👥" label="Всего студентов" value={totalStudents} color="#e0f2fe" />
        <StatCard icon="📊" label="Средний балл" value={avgGpa.toFixed(2)} color="#dcfce7" />
        <StatCard icon="🎂" label="Младший возраст" value={`${youngestAge} лет`} color="#fef3c7" />
        <StatCard icon="🏙️" label="Городов" value={uniqueCities} color="#fce7f3" />
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexWrap: 'wrap', gap: 8 }}>
        <h2 style={{ margin: 0 }}>Список студентов</h2>
        <label>
          Сортировка:{' '}
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} style={{ padding: 6, borderRadius: 6 }}>
            <option value="gpa">По среднему баллу</option>
            <option value="name">По имени</option>
            <option value="age">По возрасту</option>
            <option value="course">По курсу</option>
          </select>
        </label>
      </div>

      <StudentList students={students} sortBy={sortBy} />

      {/* Задание 1 */}
      <Footer />
    </div>
  );
}

export default StudentsApp;
