import { useState } from "react";

export default function TodoItem({ todo, onToggle, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);

  // GÜNCELLE (Update)
  const save = () => {
    if (draft.trim()) onUpdate(todo.id, draft.trim());
    else setDraft(todo.text);
    setEditing(false);
  };

  return (
    <li className={`todo-item ${todo.completed ? "done" : ""}`}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        aria-label={`${todo.text} görevini ${todo.completed ? "aktif yap" : "tamamlandı olarak işaretle"}`}
      />

      {editing ? (
        <input
          className="edit-input"
          value={draft}
          autoFocus
          aria-label={`${todo.text} görevini düzenle`}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") save();
            if (e.key === "Escape") { setDraft(todo.text); setEditing(false); }
          }}
        />
      ) : (
        <span className="text" onDoubleClick={() => setEditing(true)}>{todo.text}</span>
      )}

      <div className="actions">
        {editing ? (
          <button className="btn btn-primary" onClick={save}>Kaydet</button>
        ) : (
          <button className="btn" onClick={() => setEditing(true)}>Düzenle</button>
        )}
        {/* SİL (Delete) */}
        <button className="btn btn-danger" onClick={() => onDelete(todo.id)}>Sil</button>
      </div>
    </li>
  );
}
