import { useState } from "react";
export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");
  const [err, setErr] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!title.trim()) { setErr("Title kavali bro!"); return; }
    onAdd(title.trim(), priority, dueDate);
    setTitle(""); setPriority("Medium"); setDueDate(""); setErr("");
  };

  return (
    <form onSubmit={submit} className="form">
      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="New task..." />
      <select value={priority} onChange={e => setPriority(e.target.value)}><option>Low</option><option>Medium</option><option>High</option></select>
      <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} />
      <button type="submit">Add</button>
      {err && <p className="err">{err}</p>}
    </form>
  );
}