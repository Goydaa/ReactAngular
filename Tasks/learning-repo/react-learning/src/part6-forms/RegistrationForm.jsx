import { useRef, useState } from 'react';
import { validateForm } from './utils/validation';
import { inputStyle, errorStyle, labelStyle, primaryButton } from './utils/styles';

const emptyForm = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  age: '',
  agree: false,
};

// Практика ч.6 + упражнение 3: после неудачного сабмита фокусируется
// первое невалидное поле. Делаем это через refs (а не document.querySelector).
function RegistrationForm({ onSuccess }) {
  const [form, setForm] = useState(emptyForm);
  const [touched, setTouched] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  // Объект ref'ов: { name: <input>, email: <input>, ... }
  const fieldRefs = useRef({});
  const setRef = (field) => (el) => {
    fieldRefs.current[field] = el;
  };

  // Ошибки — производные от form, в state не храним
  const errors = validateForm(form);
  const isValid = Object.keys(errors).length === 0;

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  }

  function handleBlur(e) {
    setTouched((prev) => ({ ...prev, [e.target.name]: true }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    // Показать все ошибки
    const allTouched = Object.keys(form).reduce((acc, key) => ({ ...acc, [key]: true }), {});
    setTouched(allTouched);

    if (!isValid) {
      // Порядок ключей errors совпадает с порядком полей в форме
      const firstErrorField = Object.keys(errors)[0];
      fieldRefs.current[firstErrorField]?.focus();
      return;
    }

    onSuccess?.(form);

    setForm(emptyForm);
    setTouched({});
    setShowPassword(false);
    fieldRefs.current.name?.focus();
  }

  function renderError(field) {
    if (!touched[field] || !errors[field]) return null;
    return <p style={errorStyle}>{errors[field]}</p>;
  }

  const hasError = (field) => touched[field] && errors[field];

  return (
    <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div>
        <label htmlFor="reg-name" style={labelStyle}>Имя</label>
        <input id="reg-name" name="name" ref={setRef('name')} value={form.name}
          onChange={handleChange} onBlur={handleBlur} style={inputStyle(hasError('name'))} />
        {renderError('name')}
      </div>

      <div>
        <label htmlFor="reg-email" style={labelStyle}>Email</label>
        <input id="reg-email" name="email" type="email" ref={setRef('email')} value={form.email}
          onChange={handleChange} onBlur={handleBlur} style={inputStyle(hasError('email'))} />
        {renderError('email')}
      </div>

      <div>
        <label htmlFor="reg-password" style={labelStyle}>Пароль</label>
        <div style={{ display: 'flex', gap: 6 }}>
          <input id="reg-password" name="password" type={showPassword ? 'text' : 'password'}
            ref={setRef('password')} value={form.password}
            onChange={handleChange} onBlur={handleBlur} style={inputStyle(hasError('password'))} />
          <button type="button" onClick={() => setShowPassword((v) => !v)}
            style={{ padding: '0 12px', cursor: 'pointer' }}>
            {showPassword ? '🙈' : '👁️'}
          </button>
        </div>
        {renderError('password')}
      </div>

      <div>
        <label htmlFor="reg-confirm" style={labelStyle}>Повтор пароля</label>
        <input id="reg-confirm" name="confirmPassword" type="password" ref={setRef('confirmPassword')}
          value={form.confirmPassword} onChange={handleChange} onBlur={handleBlur}
          style={inputStyle(hasError('confirmPassword'))} />
        {renderError('confirmPassword')}
      </div>

      <div>
        <label htmlFor="reg-age" style={labelStyle}>Возраст</label>
        <input id="reg-age" name="age" type="number" ref={setRef('age')} value={form.age}
          onChange={handleChange} onBlur={handleBlur} style={inputStyle(hasError('age'))} />
        {renderError('age')}
      </div>

      <div>
        <label style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <input name="agree" type="checkbox" ref={setRef('agree')} checked={form.agree}
            onChange={handleChange} onBlur={handleBlur} />
          Согласен с условиями
        </label>
        {renderError('agree')}
      </div>

      <button type="submit" disabled={!isValid} style={primaryButton(isValid)}>
        Зарегистрироваться
      </button>
    </form>
  );
}

export default RegistrationForm;
