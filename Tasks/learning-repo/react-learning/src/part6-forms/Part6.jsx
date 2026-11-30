import { useState } from 'react';
import Section from '../components/Section';
import RegistrationForm from './RegistrationForm';
import ReviewForm from './ReviewForm';
import DependentForm from './DependentForm';
import FileInput from './FileInput';
import InactivityForm from './InactivityForm';
import MultiStepForm from './MultiStepForm';

function Part6() {
  const [registered, setRegistered] = useState(null);

  return (
    <div style={{ maxWidth: 560, margin: '0 auto', padding: 24 }}>
      <h1>Часть 6: формы и useRef</h1>

      <Section title="Практика: регистрация (+ упр. 3: фокус на первом невалидном поле)">
        {registered ? (
          <div style={{ padding: 16, background: '#dcfce7', borderRadius: 8 }}>
            <p style={{ marginTop: 0 }}>✅ Спасибо, {registered.name}!</p>
            <button onClick={() => setRegistered(null)}>Зарегистрировать ещё</button>
          </div>
        ) : (
          <>
            <p style={{ color: '#64748b', fontSize: 13, marginTop: 0 }}>
              Кнопка активна только при валидной форме. Чтобы увидеть фокус на ошибке, оставьте поля
              пустыми и нажмите Enter в любом поле.
            </p>
            <RegistrationForm onSuccess={setRegistered} />
          </>
        )}
      </Section>

      <Section title="1. Форма отзыва">
        <ReviewForm />
      </Section>
      <Section title="2. Страна и город (зависимая валидация)">
        <DependentForm />
      </Section>
      <Section title="4. Файловый инпут">
        <FileInput />
      </Section>
      <Section title="5. Подсказка при бездействии (30 с)">
        <InactivityForm />
      </Section>
      <Section title="6. Многошаговая форма">
        <MultiStepForm />
      </Section>
    </div>
  );
}

export default Part6;
