import { useEffect, useMemo, useState } from "react";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

const STORAGE_KEY = "tasks_v3";

export default function Dashboard() {
  const [tasks, setTasks] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all"); // all | pending | completed
  const [sortBy, setSortBy] = useState("newest"); // newest | oldest | priority | due

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const stats = useMemo(() => {
    const completed = tasks.filter((t) => t.completed).length;
    const pending = tasks.length - completed;
    const total = tasks.length;
    const progress = total === 0 ? 0 : Math.round((completed / total) * 100);
    return { total, pending, completed, progress };
  }, [tasks]);

  function addTask(task) {
    const title = task.title.trim();
    const description = task.description.trim();
    if (!title || !description) return false;

    const newTask = {
      id: Date.now(),
      title,
      description,
      completed: false,
      priority: task.priority || "medium",
      category: (task.category || "").trim(),
      dueDate: task.dueDate || "",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setTasks((prev) => [newTask, ...prev]);
    return true;
  }

  function toggleTask(id) {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, completed: !t.completed, updatedAt: new Date().toISOString() }
          : t
      )
    );
  }

  function deleteTask(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  function updateTask(id, updates) {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, ...updates, updatedAt: new Date().toISOString() } : t
      )
    );
  }

  function clearAll() {
    setTasks([]);
  }

  function clearCompleted() {
    setTasks((prev) => prev.filter((t) => !t.completed));
  }

  function markAllCompleted() {
    setTasks((prev) =>
      prev.map((t) => (t.completed ? t : { ...t, completed: true, updatedAt: new Date().toISOString() }))
    );
  }

  const visibleTasks = useMemo(() => {
    const q = query.trim().toLowerCase();
    let filtered = tasks;

    if (statusFilter === "pending") filtered = filtered.filter((t) => !t.completed);
    if (statusFilter === "completed") filtered = filtered.filter((t) => t.completed);

    if (q) {
      filtered = filtered.filter((t) => {
        const hay = `${t.title} ${t.description} ${t.category}`.toLowerCase();
        return hay.includes(q);
      });
    }

    const priorityRank = { high: 3, medium: 2, low: 1 };

    filtered = [...filtered].sort((a, b) => {
      if (sortBy === "newest") return new Date(b.createdAt) - new Date(a.createdAt);
      if (sortBy === "oldest") return new Date(a.createdAt) - new Date(b.createdAt);
      if (sortBy === "priority") return priorityRank[b.priority] - priorityRank[a.priority];
      if (sortBy === "due") {
        const ad = a.dueDate ? new Date(a.dueDate) : null;
        const bd = b.dueDate ? new Date(b.dueDate) : null;
        if (!ad && !bd) return 0;
        if (!ad) return 1;
        if (!bd) return -1;
        return ad - bd;
      }
      return 0;
    });

    return filtered;
  }, [tasks, query, statusFilter, sortBy]);

  const hasTasks = tasks.length > 0;
  const hasCompleted = tasks.some((t) => t.completed);

  return (
    <main className="dash" id="tasks">
      <section className="dashTop">
        <div className="dashTitle">
          <h2>Dashboard</h2>
          <p className="muted">
            Use search and filters to focus. Edit tasks anytime. Everything saves automatically.
          </p>
        </div>

        <div className="kpis">
          <div className="kpiCard">
            <p className="kpiLabel">Total</p>
            <p className="kpiValue">{stats.total}</p>
          </div>
          <div className="kpiCard">
            <p className="kpiLabel">Pending</p>
            <p className="kpiValue">{stats.pending}</p>
          </div>
          <div className="kpiCard">
            <p className="kpiLabel">Completed</p>
            <p className="kpiValue">{stats.completed}</p>
          </div>
        </div>
      </section>

      <section className="progressPanel">
        <div className="progressRow">
          <span className="muted">Progress</span>
          <strong>{stats.progress}%</strong>
        </div>
        <div className="progressBar">
          <div className="progressFill" style={{ width: `${stats.progress}%` }} />
        </div>
      </section>

      <section className="controlsPanel">
        <div className="controlsLeft">
          <div className="control">
            <label>Search</label>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search title, description, or category..."
            />
          </div>

          <div className="control">
            <label>Status</label>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="all">All</option>
              <option value="pending">Pending</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          <div className="control">
            <label>Sort</label>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="newest">Newest</option>
              <option value="oldest">Oldest</option>
              <option value="priority">Priority</option>
              <option value="due">Due Date</option>
            </select>
          </div>
        </div>

        <div className="controlsRight">
          <button className="btn" onClick={markAllCompleted} disabled={!hasTasks}>
            Mark All Completed
          </button>
          <button className="btn" onClick={clearCompleted} disabled={!hasCompleted}>
            Clear Completed
          </button>
          <button className="btn btnDanger" onClick={clearAll} disabled={!hasTasks}>
            Clear All
          </button>
        </div>
      </section>

      <section className="dashGrid">
        <section className="panel">
          <div className="panelHeader">
            <h3>Add Task</h3>
            <span className="hint">Title + Description required</span>
          </div>
          <TaskForm onAdd={addTask} />
        </section>

        <section className="panel">
          <div className="panelHeader">
            <h3>Tasks</h3>
            <span className="hint">
              Showing <strong>{visibleTasks.length}</strong> of {tasks.length}
            </span>
          </div>

          {/* Filter Tabs (clear + visible) */}
          <div className="filterTabs">
            <button
              className={`tab ${statusFilter === "all" ? "active" : ""}`}
              onClick={() => setStatusFilter("all")}
              type="button"
            >
              All <span className="tabCount">{stats.total}</span>
            </button>

            <button
              className={`tab ${statusFilter === "pending" ? "active" : ""}`}
              onClick={() => setStatusFilter("pending")}
              type="button"
            >
              Pending <span className="tabCount">{stats.pending}</span>
            </button>

            <button
              className={`tab ${statusFilter === "completed" ? "active" : ""}`}
              onClick={() => setStatusFilter("completed")}
              type="button"
            >
              Completed <span className="tabCount">{stats.completed}</span>
            </button>

            <button
              className="tab tabGhost"
              onClick={() => setQuery("")}
              type="button"
              disabled={!query.trim()}
              title="Clear search"
            >
              Clear Search
            </button>
          </div>

          <TaskList
            tasks={visibleTasks}
            onToggle={toggleTask}
            onDelete={deleteTask}
            onUpdate={updateTask}
          />
        </section>
      </section>
    </main>
  );
}
