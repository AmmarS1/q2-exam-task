import { useState } from "react";

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("medium");
  const [category, setCategory] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const ok = onAdd({ title, description, priority, category, dueDate });
    if (!ok) {
      setError("Please enter both a task title and description.");
      return;
    }

    setTitle("");
    setDescription("");
    setPriority("medium");
    setCategory("");
    setDueDate("");
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="field">
        <label>Task Title</label>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g., Prepare React practical"
        />
      </div>

      <div className="field">
        <label>Task Description</label>
        <textarea
          rows="3"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Add details..."
        />
      </div>

      <div className="row3">
        <div className="field">
          <label>Priority</label>
          <select value={priority} onChange={(e) => setPriority(e.target.value)}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div className="field">
          <label>Category (optional)</label>
          <input
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="e.g., Study, Work"
          />
        </div>

        <div className="field">
          <label>Due Date (optional)</label>
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </div>
      </div>

      {error && <p className="error">{error}</p>}

      <button className="btn" type="submit">Add Task</button>
    </form>
  );
}
