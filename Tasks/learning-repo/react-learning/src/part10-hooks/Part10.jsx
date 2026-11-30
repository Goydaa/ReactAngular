import Section from '../components/Section';
import { TasksProvider } from '../part9-context/context/TasksContext';
import AddTask from '../part9-context/components/AddTask';
import TaskListOptimized from './TaskListOptimized';
import SearchDebounce from './SearchDebounce';
import PreviousDemo from './PreviousDemo';
import MemoListDemo from './MemoListDemo';

function Part10() {
  return (
    <div style={{ maxWidth: 640, margin: '0 auto', padding: 24 }}>
      <h1>Часть 10: продвинутые хуки</h1>

      <Section title="Практика: Todo с memo + useCallback + useMemo (задачи общие с частью 9)">
        <TasksProvider>
          <AddTask />
          <TaskListOptimized />
        </TasksProvider>
      </Section>
      <Section title="1. useDebounce: поиск с «печатает...»"><SearchDebounce /></Section>
      <Section title="2. usePrevious"><PreviousDemo /></Section>
      <Section title="3. Оптимизация списка (memo)"><MemoListDemo /></Section>
    </div>
  );
}

export default Part10;
