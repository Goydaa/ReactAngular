import Badge from './Badge';

// Задание 6: блок навыков вынесен из StudentCard в отдельный компонент.
function SkillsList({ skills }) {
  return (
    <div style={{ marginTop: 12 }}>
      <strong style={{ fontSize: '14px' }}>Навыки:</strong>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: 6 }}>
        {skills.map((skill) => (
          // key = сам навык: в рамках одного студента они уникальны
          <Badge
            key={skill}
            text={skill}
            color="#eef2ff"
            textColor="#4338ca"
            radius="6px"
          />
        ))}
      </div>
    </div>
  );
}

export default SkillsList;
