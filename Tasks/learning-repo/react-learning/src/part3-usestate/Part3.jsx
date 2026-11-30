import Section from '../components/Section';
import StepCounter from './StepCounter';
import ThemeSwitcher from './ThemeSwitcher';
import LoginForm from './LoginForm';
import ShoppingList from './ShoppingList';

function Part3() {
  return (
    <div style={{ maxWidth: 700, margin: '0 auto', padding: 24 }}>
      <h1>Часть 3: useState и события</h1>

      <Section title="1. Счётчик с шагом">
        <StepCounter />
      </Section>

      <Section title="2. Переключатель темы">
        <ThemeSwitcher />
      </Section>

      <Section title="3. Форма логина">
        <LoginForm />
      </Section>

      <Section title="4. Список покупок">
        <ShoppingList />
      </Section>
    </div>
  );
}

export default Part3;
