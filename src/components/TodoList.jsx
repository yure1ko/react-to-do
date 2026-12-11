import TodoItem from "./TodoItem.jsx";

// LİSTELE (Read)
export default function TodoList({ todos, ...handlers }) {
  if (todos.length === 0) {
    return <p className="empty">Gösterilecek görev yok.</p>;
  }
  return (
    <ul className="todo-list">
      {todos.map((t) => (
        <TodoItem key={t.id} todo={t} {...handlers} />
      ))}
    </ul>
  );
}
