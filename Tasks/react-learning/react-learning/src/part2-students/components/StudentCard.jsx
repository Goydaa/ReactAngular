import Badge from './Badge';
import SkillsList from './SkillsList';

function StudentCard({ student }) {
  const { name, age, course, city, gpa, skills } = student;

  function renderStars(rating) {
    const fullStars = Math.round(rating);
    const emptyStars = 5 - fullStars;
    return '⭐'.repeat(fullStars) + '☆'.repeat(emptyStars);
  }

  const courseColor = course >= 3 ? '#28a745' : '#ffc107';

  // Задание 5: аватар. encodeURIComponent — чтобы пробелы и кириллица
  // корректно попали в URL.
  const avatarUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random&color=fff&size=96`;

  return (
    <div
      style={{
        border: '1px solid #e0e0e0',
        borderRadius: '12px',
        padding: '20px',
        background: 'white',
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
      }}
    >
      {/* Шапка: аватар + имя + бейдж курса */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 12,
          marginBottom: 12,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <img
            src={avatarUrl}
            alt={`Аватар: ${name}`}
            width={48}
            height={48}
            style={{ borderRadius: '50%' }}
          />
          <h3 style={{ margin: 0, fontSize: '18px' }}>{name}</h3>
        </div>

        {/* Задание 2: Badge вместо инлайн-стилей */}
        <Badge text={`${course} курс`} color={courseColor} />
      </div>

      {/* Задание 3: условный рендер — значок для отличников */}
      {gpa >= 4.5 && (
        <div style={{ marginBottom: 8 }}>
          <Badge text="🏆 Отличник" color="#f59e0b" />
        </div>
      )}

      <p style={{ margin: '6px 0', color: '#555' }}>
        <strong>Возраст:</strong> {age} лет
      </p>
      <p style={{ margin: '6px 0', color: '#555' }}>
        <strong>Город:</strong> {city}
      </p>
      <p style={{ margin: '6px 0', color: '#555' }}>
        <strong>Средний балл:</strong> {gpa} {renderStars(gpa)}
      </p>

      {/* Задание 6: отдельный компонент */}
      <SkillsList skills={skills} />
    </div>
  );
}

export default StudentCard;
