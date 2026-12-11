import { useState } from "react";

// EKLE (Create)
export default function TodoForm({ onAdd }) {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAdd(text);
    setText("");
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Yeni görev yaz..."
        aria-label="Yeni görev"
      />
      <button type="submit" className="btn btn-primary">Ekle</button>
    </form>
  );
}
