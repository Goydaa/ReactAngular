import { useState } from 'react';
import { inputStyle, errorStyle, labelStyle, primaryButton } from './utils/styles';

// Упражнение 2 (ч.6): валидация города зависит от выбранной страны.
const countries = {
  ru: { label: 'Россия',    pattern: /^[а-яё\s-]+$/i,       hint: 'только кириллица' },
  us: { label: 'США',       pattern: /^[a-z\s.'-]+$/i,      hint: 'только латиница' },
  de: { label: 'Германия',  pattern: /^[a-zäöüß\s-]+$/i,    hint: 'латиница (можно ä, ö, ü, ß)' },
};

function validate({ country, city }) {
  const errors = {};
  const rules = countries[country];
  const value = city.trim();

  if (!value) errors.city = 'Введите город';
  else if (value.length < 2) errors.city = 'Минимум 2 символа';
  else if (!rules.pattern.test(value)) errors.city = `Для страны «${rules.label}»: ${rules.hint}`;

  return errors;
}

function DependentForm() {
  const [form, setForm] = useState({ country: 'ru', city: '' });
  const [touchedCity, setTouchedCity] = useState(false);
  const [saved, setSaved] = useState(null);

  // Ошибка пересчитывается при смене И города, И страны
  const errors = validate(form);
  const isValid = Object.keys(errors).length === 0;
  const showCityError = touchedCity && errors.city;

  function handleCountryChange(e) {
    setForm((prev) => ({ ...prev, country: e.target.value }));
    // Если город уже введён — сразу показываем, подходит ли он новой стране
    if (form.city) setTouchedCity(true);
  }

  function handleSubmit(e) {
    e.preventDefault();
    setTouchedCity(true);
    if (!isValid) return;
    setSaved({ country: countries[form.country].label, city: form.city.trim() });
  }

  return (
    <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 360 }}>
      <div>
        <label htmlFor="dep-country" style={labelStyle}>Страна</label>
        <select id="dep-country" value={form.country} onChange={handleCountryChange} style={inputStyle(false)}>
          {Object.entries(countries).map(([key, c]) => (
            <option key={key} value={key}>{c.label}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="dep-city" style={labelStyle}>Город</label>
        <input id="dep-city" value={form.city}
          onChange={(e) => setForm((p) => ({ ...p, city: e.target.value }))}
          onBlur={() => setTouchedCity(true)}
          placeholder={countries[form.country].hint}
          style={inputStyle(showCityError)} />
        {showCityError && <p style={errorStyle}>{errors.city}</p>}
      </div>

      <button type="submit" disabled={!isValid} style={primaryButton(isValid)}>Сохранить</button>
      {saved && <p style={{ color: '#15803d', margin: 0 }}>✅ Сохранено: {saved.city}, {saved.country}</p>}
    </form>
  );
}

export default DependentForm;
