import { useEffect, useState } from "react";

export default function TaskForm({ initial, onSubmit, onCancel, loading }) {
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("OPEN");
  const [err, setErr] = useState("");

  useEffect(() => {
    setTitle(initial?.title || "");
    setStatus(initial?.status || "OPEN");
  }, [initial]);

  function validate() {
    if (!title.trim()) return "Title is required.";
    if (title.trim().length > 120) return "Title too long (max 120).";
    return "";
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErr("");
    const v = validate();
    if (v) return setErr(v);

    await onSubmit({ title: title.trim(), status });
    setTitle("");
    setStatus("OPEN");
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: "grid", gap: 10 }}>
      <div style={{ display: "grid", gap: 8 }}>
        <label style={{ fontWeight: 600 }}>{initial ? "Edit Task" : "Create Task"}</label>
        <input
          value={title}
          placeholder="Task title"
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div style={{ display: "grid", gap: 6 }}>
        <label>Status</label>
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="OPEN">OPEN</option>
          <option value="DONE">DONE</option>
        </select>
      </div>

      {err && <p style={{ color: "crimson", margin: 0 }}>{err}</p>}

      <div style={{ display: "flex", gap: 10 }}>
        <button disabled={loading} type="submit">
          {loading ? "Saving..." : initial ? "Update" : "Add"}
        </button>
        {initial && (
          <button type="button" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
