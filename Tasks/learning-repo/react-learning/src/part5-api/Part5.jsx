import Section from '../components/Section';
import UsersApp from './UsersApp';
import CatFact from './CatFact';
import Weather from './Weather';
import PostsPagination from './PostsPagination';
import DebouncedSearch from './DebouncedSearch';

function Part5() {
  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: 24 }}>
      <h1>Часть 5: useEffect и API</h1>
      <p style={{ color: '#64748b' }}>Нужен интернет: данные берутся с публичных API.</p>

      <Section title="Практика: пользователи (jsonplaceholder)">
        <UsersApp />
      </Section>
      <Section title="1. Факты о кошках">
        <CatFact />
      </Section>
      <Section title="2. Погода (open-meteo)">
        <Weather />
      </Section>
      <Section title="3. Пагинация постов">
        <PostsPagination />
      </Section>
      <Section title="4. Поиск с debounce">
        <DebouncedSearch />
      </Section>
    </div>
  );
}

export default Part5;
