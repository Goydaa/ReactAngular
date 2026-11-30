import { useRef, useState } from 'react';
import { inputStyle, errorStyle, labelStyle, primaryButton } from './utils/styles';

// Упражнение 1 (ч.6): форма отзыва — имя, оценка 1–5, текст (min 10 символов).
// Валидация, disabled-кнопка, сброс. Заодно упр. 3: фокус на первом невалидном поле.
const emptyForm = { name: '', rating: 0, text: '' };

function validateReview({ name, rating, text }) {
  const errors = {};
  if (!name.trim()) errors.name = 'Введите имя';
  if (rating < 1) errors.rating = 'Поставьте оценку';
  const len = text.trim().length;
  if (len === 0) errors.text = 'Напишите отзыв';
  else if (len < 10) errors.text = `Минимум 10 символов (сейчас ${len})`;
  return errors;
}

function ReviewForm() {
  const [form, setForm] = useState(emptyForm);
  const [touched, setTouched] = useState({});
  const [reviews, setReviews] = useState([]);

  const nameRef = useRef(null);
  const ratingRef = useRef(null);
  const textRef = useRef(null);
  const refs = { name: nameRef, rating: ratingRef, text: textRef };

  const errors = validateReview(form);
  const isValid = Object.keys(errors).length === 0;
  const showError = (field) => touched[field] && errors[field];

  function touch(field) {
    setTouched((prev) => ({ ...prev, [field]: true }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setTouched({ name: true, rating: true, text: true });

    if (!isValid) {
      refs[Object.keys(errors)[0]].current?.focus();
      return;
    }

    setReviews((prev) => [{ id: Date.now(), ...form, name: form.name.trim(), text: form.text.trim() }, ...prev]);
    setForm(emptyForm);   // сброс
    setTouched({});
    nameRef.current?.focus();
  }

  return (
    <div>
      <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div>
          <label htmlFor="rv-name" style={labelStyle}>Имя</label>
          <input id="rv-name" ref={nameRef} value={form.name}
            onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
            onBlur={() => touch('name')} style={inputStyle(showError('name'))} />
          {showError('name') && <p style={errorStyle}>{errors.name}</p>}
        </div>

        <div>
          <span style={labelStyle}>Оценка</span>
          {/* tabIndex=-1: контейнер можно сфокусировать программно */}
          <div ref={ratingRef} tabIndex={-1} style={{ outline: 'none' }}>
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => { setForm((p) => ({ ...p, rating: star })); touch('rating'); }}
                aria-label={`${star} из 5`}
                style={{ background: 'transparent', border: 'none', fontSize: 26, cursor: 'pointer',
                  color: star <= form.rating ? '#f59e0b' : '#d1d5db' }}
              >
                ★
              </button>
            ))}
          </div>
          {showError('rating') && <p style={errorStyle}>{errors.rating}</p>}
        </div>

        <div>
          <label htmlFor="rv-text" style={labelStyle}>Отзыв</label>
          <textarea id="rv-text" ref={textRef} rows={3} value={form.text}
            onChange={(e) => setForm((p) => ({ ...p, text: e.target.value }))}
            onBlur={() => touch('text')} style={inputStyle(showError('text'))} />
          {showError('text') && <p style={errorStyle}>{errors.text}</p>}
        </div>

        <button type="submit" disabled={!isValid} style={primaryButton(isValid)}>Отправить отзыв</button>
      </form>

      {reviews.length > 0 && (
        <ul style={{ listStyle: 'none', padding: 0, margin: '16px 0 0' }}>
          {reviews.map((r) => (
            <li key={r.id} style={{ padding: '10px 0', borderTop: '1px solid #eee' }}>
              <strong>{r.name}</strong>{' '}
              <span style={{ color: '#f59e0b' }}>{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</span>
              <p style={{ margin: '4px 0 0' }}>{r.text}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ReviewForm;
