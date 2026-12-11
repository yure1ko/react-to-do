import { useState } from "react";
import TodoForm from "../components/TodoForm.jsx";
import TodoList from "../components/TodoList.jsx";
import useLocalStorage from "../hooks/useLocalStorage.js";
import { createTodo } from "../interfaces/todo.js";

const FILTERS = { all: "Tümü", active: "Aktif", done: "Biten" };

export default function Home() {
  const [todos, setTodos] = useLocalStorage("todos", []);
  const [filter, setFilter] = useState("all");

  const add = (text) => setTodos([createTodo(text), ...todos]);
  const toggle = (id) =>
    setTodos(todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  const update = (id, text) =>
    setTodos(todos.map((t) => (t.id === id ? { ...t, text } : t)));
  const remove = (id) => setTodos(todos.filter((t) => t.id !== id));
  const clearDone = () => setTodos(todos.filter((t) => !t.completed));

  const visible = todos.filter((t) =>
    filter === "all" ? true : filter === "done" ? t.completed : !t.completed
  );
  const left = todos.filter((t) => !t.completed).length;
  const done = todos.filter((t) => t.completed).length;

  return (
    <main className="card">
      <h1>Görev Listesi</h1>

      <TodoForm onAdd={add} />

      <div className="filters">
        {Object.entries(FILTERS).map(([key, label]) => (
          <button
            key={key}
            className={`btn ${filter === key ? "btn-primary" : ""}`}
            aria-pressed={filter === key}
            onClick={() => setFilter(key)}
          >
            {label}
          </button>
        ))}
      </div>

      <TodoList todos={visible} onToggle={toggle} onUpdate={update} onDelete={remove} />

      <footer className="footer">
        <span>{left} görev kaldı</span>
        {done > 0 && (
          <button className="btn btn-clear" onClick={clearDone}>Bitenleri temizle</button>
        )}
      </footer>
    </main>
  );
}
