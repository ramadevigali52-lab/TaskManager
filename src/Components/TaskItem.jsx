import { useState } from "react";
export default function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [val, setVal] = useState(task.title);
  const isOverdue = !task.completed && task.dueDate && new Date(task.dueDate) < new Date(new Date().toDateString());
  const save = () => { if (!val.trim()) return; onEdit(task.id, val.trim()); setEditing(false); };

  return (
    <div className={`task ${task.completed ? "done" : ""}`}>
      <input type="checkbox" checked={task.completed} onChange={() => onToggle(task.id)} />
      {editing ? (
        <input autoFocus value={val} onChange={e => setVal(e.target.value)} onKeyDown={e => { if (e.key === "Enter") save(); if (e.key === "Escape") setEditing(false); }} onBlur={save} />
      ) : (<span onDoubleClick={() => setEditing(true)}>{task.title}</span>)}
      <span className={`badge ${task.priority}`}>{task.priority}</span>
      {task.dueDate && <span>{task.dueDate}</span>}
      {isOverdue && <span className="overdue">Overdue</span>}
      <button onClick={() => setEditing(true)}>Edit</button>
      <button onClick={() => onDelete(task.id)}>Delete</button>
    </div>
  );
}