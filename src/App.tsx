import React, { useEffect, useMemo, useState } from "react";

type Task = {
  id: string;
  text: string;
  completed: boolean;
};

type Filter = "all" | "active" | "completed";

const uid = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

export default function App() {
  const [tasks, setTasks] = useState<Task[]>(() => {
    try {
      const raw = localStorage.getItem("todo_v1");
      return raw ? (JSON.parse(raw) as Task[]) : [];
    } catch {
      return [];
    }
  });

  const [text, setText] = useState("");
  const [filter, setFilter] = useState<Filter>("all");

  useEffect(() => {
    localStorage.setItem("todo_v1", JSON.stringify(tasks));
  }, [tasks]);

  const remaining = tasks.filter((t) => !t.completed).length;

  const filtered = useMemo(() => {
    if (filter === "active") return tasks.filter((t) => !t.completed);
    if (filter === "completed") return tasks.filter((t) => t.completed);
    return tasks;
  }, [tasks, filter]);

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    const v = text.trim();
    if (!v) return;
    setTasks((prev) => [{ id: uid(), text: v, completed: false }, ...prev]);
    setText("");
  };

  const toggle = (id: string) =>
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );

  const clearCompleted = () =>
    setTasks((prev) => prev.filter((t) => !t.completed));

  return (
    <div className="page">
      <h1 className="title">todos</h1>
      <div className="todo">
        <form onSubmit={addTask} className="inputRow">
          <input
            placeholder="What needs to be done?"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="newTask"
            data-testid="new-task-input"
          />
        </form>

        <ul className="list" data-testid="task-list">
          {filtered.map((t) => (
            <li key={t.id} className={`item ${t.completed ? "completed" : ""}`}>
              <label>
                <input
                  type="checkbox"
                  checked={t.completed}
                  onChange={() => toggle(t.id)}
                  data-testid={`toggle-${t.id}`}
                />
                <span className="text">{t.text}</span>
              </label>
            </li>
          ))}
        </ul>

        {tasks.length > 0 && (
          <footer className="footer">
            <span>
              {remaining} item{remaining !== 1 ? "s" : ""} left
            </span>

            <div className="filters">
              <button
                type="button"
                onClick={() => setFilter("all")}
                className={filter === "all" ? "active" : ""}
              >
                All
              </button>
              <button
                type="button"
                onClick={() => setFilter("active")}
                className={filter === "active" ? "active" : ""}
              >
                Active
              </button>
              <button
                type="button"
                onClick={() => setFilter("completed")}
                className={filter === "completed" ? "active" : ""}
              >
                Completed
              </button>
            </div>

            <button type="button" onClick={clearCompleted} className="clear">
              Clear completed
            </button>
          </footer>
        )}
      </div>
    </div>
  );
}
