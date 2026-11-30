import StudentCard from './StudentCard';

// Задание 7: пропс sortBy — 'name' | 'age' | 'gpa' | 'course'.
// Правила сортировки:
//   name   — по алфавиту (А → Я)
//   age    — по возрасту (младшие первыми)
//   course — по курсу (с 1-го)
//   gpa    — по среднему баллу (лучшие первыми)
// Если sortBy не передан или неизвестен — порядок как в исходных данных.
function sortStudents(students, sortBy) {
  // ВАЖНО: пропсы нельзя мутировать. sort() меняет массив «на месте»,
  // поэтому сначала делаем копию через [...students].
  const copy = [...students];

  switch (sortBy) {
    case 'name':
      return copy.sort((a, b) => a.name.localeCompare(b.name, 'ru'));
    case 'age':
      return copy.sort((a, b) => a.age - b.age);
    case 'course':
      return copy.sort((a, b) => a.course - b.course);
    case 'gpa':
      return copy.sort((a, b) => b.gpa - a.gpa);
    default:
      return copy;
  }
}

function StudentList({ students, sortBy }) {
  if (students.length === 0) {
    return (
      <p style={{ textAlign: 'center', color: '#888', padding: '40px 0' }}>
        Студентов пока нет 😔
      </p>
    );
  }

  const sorted = sortStudents(students, sortBy);

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
        gap: '16px',
      }}
    >
      {sorted.map((student) => (
        <StudentCard key={student.id} student={student} />
      ))}
    </div>
  );
}

export default StudentList;
