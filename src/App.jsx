import { useEffect, useState, useMemo } from "react";
import TaskForm from "./Components/TaskForm";
import TaskItem from "./Components/TaskItem";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("dueDate");

  const loadTasks = async () => {
    setLoading(true); setError("");
    try {
      const saved = localStorage.getItem("tasks");
      if (saved) { setTasks(JSON.parse(saved)); }
      else {
        const res = await fetch("/tasks.json");
        if (!res.ok) throw new Error("Failed");
        setTasks(await res.json());
      }
    } catch { setError("Tasks load avvaledu."); }
    setLoading(false);
  };

  useEffect(() => { loadTasks(); }, []);
  useEffect(() => { if (!loading) localStorage.setItem("tasks", JSON.stringify(tasks)); }, [tasks, loading]);

  const addTask = (title, priority, dueDate) => {
    setTasks(p => [...p, { id: Date.now(), title, priority, dueDate: dueDate || null, completed: false }]);
  };
  const toggleTask = (id) => setTasks(p => p.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  const deleteTask = (id) => { if (window.confirm("Delete cheyala?")) setTasks(p => p.filter(t => t.id !== id)); };
  const editTask = (id, newTitle) => setTasks(p => p.map(t => t.id === id ? { ...t, title: newTitle } : t));

  const filtered = useMemo(() => {
    let list = tasks.filter(t => t.title.toLowerCase().includes(search.toLowerCase()));
    if (filter === "Active") list = list.filter(t => !t.completed);
    if (filter === "Completed") list = list.filter(t => t.completed);
    if (sortBy === "dueDate") {
      list = [...list].sort((a, b) => {
        if (!a.dueDate) return 1; if (!b.dueDate) return -1;
        return new Date(a.dueDate) - new Date(b.dueDate);
      });
    } else {
      const order = { High: 0, Medium: 1, Low: 2 };
      list = [...list].sort((a, b) => order[a.priority] - order[b.priority]);
    }
    return list;
  }, [tasks, filter, search, sortBy]);

  const left = tasks.filter(t => !t.completed).length;

  if (loading) return <div className="center"><h2>Loading...</h2></div>;
  if (error) return <div className="center"><p>{error}</p><button onClick={loadTasks}>Retry</button></div>;

  return (
    <div className="container">
      <h1>Task Manager ✅</h1>
      <TaskForm onAdd={addTask} />
      <div className="controls">
        <input placeholder="Search tasks..." value={search} onChange={e => setSearch(e.target.value)} />
        <select value={sortBy} onChange={e => setSortBy(e.target.value)}>
          <option value="dueDate">Sort: Due Date</option>
          <option value="priority">Sort: Priority</option>
        </select>
      </div>
      <div className="tabs">
        {["All", "Active", "Completed"].map(f => (
          <button key={f} className={filter === f ? "active" : ""} onClick={() => setFilter(f)}>{f}</button>
        ))}
      </div>
      <p><b>{left} tasks left</b></p>
      <div className="list">
        {filtered.map(task => <TaskItem key={task.id} task={task} onToggle={toggleTask} onDelete={deleteTask} onEdit={editTask} />)}
      </div>
      {filtered.length === 0 && <p>No tasks found.</p>}
    </div>
  );
}
export default App;