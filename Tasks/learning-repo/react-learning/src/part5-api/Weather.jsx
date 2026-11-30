import { useEffect, useState } from 'react';
import { fetchJson } from './api';

// Упражнение 2 (ч.5): погода через open-meteo (ключ не нужен).
// Шаг 1: название города → координаты (geocoding API).
// Шаг 2: координаты → текущая погода (forecast API).
const GEO_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';

function Weather() {
  const [cityInput, setCityInput] = useState('');   // то, что вводит пользователь
  const [query, setQuery] = useState('');           // то, что отправлено (запускает эффект)
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!query) return;

    const controller = new AbortController();
    const { signal } = controller;

    async function load() {
      try {
        setLoading(true);
        setError(null);
        setWeather(null);

        const geo = await fetchJson(`${GEO_URL}?name=${encodeURIComponent(query)}&count=1&language=ru`, { signal });
        if (!geo.results || geo.results.length === 0) {
          throw new Error('Город не найден');
        }
        const { latitude, longitude, name, country } = geo.results[0];

        const data = await fetchJson(
          `${FORECAST_URL}?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m`,
          { signal }
        );

        setWeather({
          name,
          country,
          temp: data.current.temperature_2m,
          tempUnit: data.current_units.temperature_2m,
          wind: data.current.wind_speed_10m,
          windUnit: data.current_units.wind_speed_10m,
        });
      } catch (err) {
        if (err.name !== 'AbortError') setError(err.message);
      } finally {
        if (!signal.aborted) setLoading(false);
      }
    }

    load();
    return () => controller.abort();
  }, [query]);

  function handleSubmit(e) {
    e.preventDefault();
    setQuery(cityInput.trim());
  }

  return (
    <div>
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <input
          value={cityInput}
          onChange={(e) => setCityInput(e.target.value)}
          placeholder="Город, например Москва"
          style={{ flex: 1, padding: 10 }}
        />
        <button type="submit" disabled={!cityInput.trim() || loading} style={{ padding: '10px 16px', cursor: 'pointer' }}>
          Показать
        </button>
      </form>

      {loading && <p>Загрузка...</p>}
      {error && <p style={{ color: 'red' }}>Ошибка: {error}</p>}
      {weather && (
        <div style={{ background: '#eff6ff', borderRadius: 8, padding: 16 }}>
          <h3 style={{ marginBottom: 8 }}>{weather.name}, {weather.country}</h3>
          <p style={{ fontSize: 28, margin: '0 0 4px' }}>🌡️ {weather.temp} {weather.tempUnit}</p>
          <p style={{ margin: 0, color: '#555' }}>💨 Ветер: {weather.wind} {weather.windUnit}</p>
        </div>
      )}
    </div>
  );
}

export default Weather;
