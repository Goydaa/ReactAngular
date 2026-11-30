import { useState } from 'react';
import { inputStyle, errorStyle, labelStyle, primaryButton, secondaryButton } from './utils/styles';

// Упражнение 6 (ч.6): многошаговая форма. Состояние ВСЕЙ формы — на верхнем уровне.
const initialForm = { firstName: '', lastName: '', email: '', city: '', street: '', zip: '', confirm: false };

const steps = [
  {
    title: 'Личные данные',
    fields: [
      { name: 'firstName', label: 'Имя' },
      { name: 'lastName', label: 'Фамилия' },
      { name: 'email', label: 'Email', type: 'email' },
    ],
  },
  {
    title: 'Адрес',
    fields: [
      { name: 'city', label: 'Город' },
      { name: 'street', label: 'Улица, дом' },
      { name: 'zip', label: 'Индекс (5–6 цифр)' },
    ],
  },
  { title: 'Подтверждение', fields: [] },
];

// Валидация ТОЛЬКО текущего шага
function validateStep(index, f) {
  const e = {};
  if (index === 0) {
    if (f.firstName.trim().length < 2) e.firstName = 'Минимум 2 символа';
    if (f.lastName.trim().length < 2) e.lastName = 'Минимум 2 символа';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = 'Некорректный email';
  }
  if (index === 1) {
    if (f.city.trim().length < 2) e.city = 'Введите город';
    if (f.street.trim().length < 3) e.street = 'Введите улицу и дом';
    if (!/^\d{5,6}$/.test(f.zip)) e.zip = 'Индекс: 5–6 цифр';
  }
  if (index === 2) {
    if (!f.confirm) e.confirm = 'Подтвердите, что данные верны';
  }
  return e;
}

function MultiStepForm() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(initialForm);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const errors = validateStep(step, form);
  const isLast = step === steps.length - 1;
  const showError = (field) => touched[field] && errors[field];

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  }

  function handleBlur(e) {
    setTouched((prev) => ({ ...prev, [e.target.name]: true }));
  }

  // Enter и кнопка «Далее/Отправить» ведут сюда
  function handleSubmit(e) {
    e.preventDefault();

    // Показываем все ошибки текущего шага
    const stepFields = steps[step].fields.map((f) => f.name);
    if (isLast) stepFields.push('confirm');
    setTouched((prev) => ({ ...prev, ...Object.fromEntries(stepFields.map((n) => [n, true])) }));

    if (Object.keys(errors).length > 0) return; // не пускаем дальше

    if (isLast) setSubmitted(true);
    else setStep((s) => s + 1);
  }

  function reset() {
    setForm(initialForm);
    setTouched({});
    setStep(0);
    setSubmitted(false);
  }

  if (submitted) {
    return (
      <div style={{ background: '#dcfce7', padding: 16, borderRadius: 8 }}>
        <p style={{ marginTop: 0 }}>✅ Заявка отправлена, {form.firstName}!</p>
        <button onClick={reset} style={{ padding: '8px 14px', cursor: 'pointer' }}>Заполнить заново</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate style={{ maxWidth: 380 }}>
      {/* Индикатор шагов */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 14 }}>
        {steps.map((s, i) => (
          <div key={s.title} style={{
            flex: 1, textAlign: 'center', fontSize: 12, padding: '6px 4px', borderRadius: 6,
            background: i === step ? '#3b82f6' : i < step ? '#bfdbfe' : '#e5e7eb',
            color: i === step ? 'white' : '#374151',
          }}>
            {i + 1}. {s.title}
          </div>
        ))}
      </div>

      {/* Шаги 1–2: поля из конфигурации */}
      {steps[step].fields.map((field) => (
        <div key={field.name} style={{ marginBottom: 12 }}>
          <label htmlFor={`ms-${field.name}`} style={labelStyle}>{field.label}</label>
          <input id={`ms-${field.name}`} name={field.name} type={field.type || 'text'}
            value={form[field.name]} onChange={handleChange} onBlur={handleBlur}
            style={inputStyle(showError(field.name))} />
          {showError(field.name) && <p style={errorStyle}>{errors[field.name]}</p>}
        </div>
      ))}

      {/* Шаг 3: сводка */}
      {isLast && (
        <div style={{ marginBottom: 12 }}>
          <table style={{ width: '100%', fontSize: 14, marginBottom: 12 }}>
            <tbody>
              <tr><td>Имя</td><td><b>{form.firstName} {form.lastName}</b></td></tr>
              <tr><td>Email</td><td><b>{form.email}</b></td></tr>
              <tr><td>Адрес</td><td><b>{form.zip}, {form.city}, {form.street}</b></td></tr>
            </tbody>
          </table>
          <label style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <input type="checkbox" name="confirm" checked={form.confirm} onChange={handleChange} onBlur={handleBlur} />
            Данные верны
          </label>
          {showError('confirm') && <p style={errorStyle}>{errors.confirm}</p>}
        </div>
      )}

      <div style={{ display: 'flex', gap: 8 }}>
        <button type="button" onClick={() => setStep((s) => s - 1)} disabled={step === 0}
          style={{ ...secondaryButton, opacity: step === 0 ? 0.5 : 1 }}>
          ← Назад
        </button>
        <button type="submit" style={{ ...primaryButton(), flex: 1 }}>
          {isLast ? 'Отправить' : 'Далее →'}
        </button>
      </div>
    </form>
  );
}

export default MultiStepForm;
