import TodoItem from './TodoItem';

function TodoList({ todos, onToggle, onDelete, onEdit, emptyText = 'Здесь пусто 🎉' }) {
  if (todos.length === 0) {
    return <p style={{ textAlign: 'center', color: '#999', padding: 40 }}>{emptyText}</p>;
  }

  return (
    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} onToggle={onToggle} onDelete={onDelete} onEdit={onEdit} />
      ))}
    </ul>
  );
}

export default TodoList;
