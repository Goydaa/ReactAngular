import Section from '../components/Section';
import AddTask from './components/AddTask';
import TaskList from './components/TaskList';
import ThemeDemo from './components/ThemeDemo';
import AuthDemo from './components/AuthDemo';
import CartDemo from './components/CartDemo';

function Part9Main() {
  return (
    <div style={{ maxWidth: 640, margin: '0 auto', padding: 24 }}>
      <h1>Часть 9: Context API</h1>

      <Section title="Практика: Todo с Context (без prop drilling)">
        <AddTask />
        <TaskList />
      </Section>
      <Section title="1. Тема через Context (+ localStorage)"><ThemeDemo /></Section>
      <Section title="2. Авторизация через Context + защищённый маршрут"><AuthDemo /></Section>
      <Section title="3. Корзина: Context + useReducer"><CartDemo /></Section>
    </div>
  );
}

export default Part9Main;
