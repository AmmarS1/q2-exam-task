import { useState } from "react";

export default function TaskItem({ task, onToggle, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);

  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);
  const [priority, setPriority] = useState(task.priority || "medium");
  const [category, setCategory] = useState(task.category || "");
  const [dueDate, setDueDate] = useState(task.dueDate || "");

  function save() {
    const t = title.trim();
    const d = description.trim();
    if (!t || !d) return; // keep rule: no empty tasks
    onUpdate(task.id, { title: t, description: d, priority, category: category.trim(), dueDate });
    setIsEditing(false);
  }

  function cancel() {
    setTitle(task.title);
    setDescription(task.description);
    setPriority(task.priority || "medium");
    setCategory(task.category || "");
    setDueDate(task.dueDate || "");
    setIsEditing(false);
  }

  const prioClass =
    (task.priority || "medium") === "high"
      ? "prioHigh"
      : (task.priority || "medium") === "low"
      ? "prioLow"
      : "prioMed";

  return (
    <li className={`card ${task.completed ? "cardDone" : ""}`}>
      {!isEditing ? (
        <>
          <div className="cardTop">
            <h3 className="title">{task.title}</h3>

            <div className="rightControls">
              <span className={`status ${task.completed ? "done" : "pending"}`}>
                {task.completed ? "Completed" : "Pending"}
              </span>

              {/* Toggle Switch */}
              <label className="switch" title="Toggle completed">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => onToggle(task.id)}
                />
                <span className="slider" />
              </label>
            </div>
          </div>

          <p className="desc">{task.description}</p>

          <div className="metaRow">
            <span className={`pill ${prioClass}`}>Priority: {task.priority}</span>
            {task.category ? <span className="pill">Category: {task.category}</span> : null}
            {task.dueDate ? <span className="pill">Due: {task.dueDate}</span> : null}
          </div>

          <div className="actions">
            <button className="btn btnGhost" onClick={() => setIsEditing(true)}>
              Edit
            </button>

            <button className="btn btnDanger" onClick={() => onDelete(task.id)}>
              Delete
            </button>
          </div>
        </>
      ) : (
        <>
          <div className="editHeader">
            <strong>Edit Task</strong>
            <span className="muted">Title + description required</span>
          </div>

          <div className="field">
            <label>Title</label>
            <input value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>

          <div className="field">
            <label>Description</label>
            <textarea
              rows="3"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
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
              <label>Category</label>
              <input value={category} onChange={(e) => setCategory(e.target.value)} />
            </div>

            <div className="field">
              <label>Due Date</label>
              <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
            </div>
          </div>

          <div className="actions">
            <button className="btn" onClick={save}>Save</button>
            <button className="btn btnGhost" onClick={cancel}>Cancel</button>
          </div>
        </>
      )}
    </li>
  );
}
