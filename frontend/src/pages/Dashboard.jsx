import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../auth/AuthContext";
import { createTask, deleteTask, listTasks, updateTask } from "../api/tasks";
import "../styles/dashboard-pro.css";

function formatTime(iso) {
  try {
    return new Date(iso).toLocaleString();
  } catch {
    return iso;
  }
}

function Drawer({ open, title, children, onClose }) {
  if (!open) return null;
  return (
    <div className="backdrop" onMouseDown={onClose}>
      <div className="drawer" onMouseDown={(e) => e.stopPropagation()}>
        <div className="drawerTop">
          <div style={{ fontWeight: 900 }}>{title}</div>
          <button className="btn" onClick={onClose}>Close</button>
        </div>
        {children}
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { user, logout } = useAuth();

  const [tasks, setTasks] = useState(null);
  const [status, setStatus] = useState(""); // "", "OPEN", "DONE"
  const [query, setQuery] = useState("");
  const [qDebounced, setQDebounced] = useState("");

  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  // Drawer state
  const [editing, setEditing] = useState(null); // task object or null
  const [editTitle, setEditTitle] = useState("");
  const [editStatus, setEditStatus] = useState("OPEN");

  // Create form
  const [newTitle, setNewTitle] = useState("");

  // Debounce search
  useEffect(() => {
    const t = setTimeout(() => setQDebounced(query.trim()), 350);
    return () => clearTimeout(t);
  }, [query]);

  async function load() {
    setErr("");
    setBusy(true);
    try {
      const data = await listTasks({ q: qDebounced, status });
      setTasks(data);
    } catch (e) {
      setErr(e?.response?.data?.message || "Failed to load tasks.");
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [qDebounced, status]);

  const stats = useMemo(() => {
    const arr = tasks || [];
    const total = arr.length;
    const open = arr.filter((t) => t.status === "OPEN").length;
    const done = arr.filter((t) => t.status === "DONE").length;
    return { total, open, done };
  }, [tasks]);

  async function onCreate(e) {
    e.preventDefault();
    const title = newTitle.trim();
    if (!title) return setErr("Task title is required.");
    if (title.length > 120) return setErr("Task title too long (max 120).");

    setErr("");
    setBusy(true);
    try {
      await createTask({ title, status: "OPEN" });
      setNewTitle("");
      await load();
    } catch (e2) {
      setErr(e2?.response?.data?.message || "Create failed.");
    } finally {
      setBusy(false);
    }
  }

  function openEdit(task) {
    setEditing(task);
    setEditTitle(task.title || "");
    setEditStatus(task.status || "OPEN");
    setErr("");
  }

  async function saveEdit() {
    if (!editing) return;
    const title = editTitle.trim();
    if (!title) return setErr("Title is required.");
    if (title.length > 120) return setErr("Title too long (max 120).");

    setErr("");
    setBusy(true);
    try {
      await updateTask(editing._id, { title, status: editStatus });
      setEditing(null);
      await load();
    } catch (e) {
      setErr(e?.response?.data?.message || "Update failed.");
    } finally {
      setBusy(false);
    }
  }

  async function onDelete(id) {
    const ok = window.confirm("Delete this task?");
    if (!ok) return;

    setErr("");
    setBusy(true);
    try {
      await deleteTask(id);
      await load();
    } catch (e) {
      setErr(e?.response?.data?.message || "Delete failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="pro-shell">
      <div className="pro-wrap">
        {/* Topbar */}
        <div className="pro-topbar">
          <div className="pro-brand">
            <div className="pro-title">Dashboard</div>
            <div className="pro-sub">
              Signed in as <b>{user?.email}</b>
            </div>
          </div>

          <div className="pro-actions">
            <button className="btn" onClick={load} disabled={busy}>
              {busy ? "Refreshing..." : "Refresh"}
            </button>
            <button className="btn btnDanger" onClick={logout}>
              Logout
            </button>
          </div>
        </div>

        <div className="grid">
          {/* Left: Tasks */}
          <div className="panel">
            <div className="panelTitle">Tasks</div>
            <div className="panelHint">Create, search, filter, edit & manage tasks.</div>

            {/* Create */}
            <form onSubmit={onCreate} className="searchRow">
              <input
                className="input"
                placeholder="Create a task (e.g., Finish dashboard UI)"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
              />
              <button className="btn btnPrimary" disabled={busy}>
                Add Task
              </button>
            </form>

            {/* Search + filters */}
            <div className="searchRow">
              <input
                className="input"
                placeholder="Search tasks…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            <div className="chips">
              <button
                className={`chip ${status === "" ? "chipActive" : ""}`}
                onClick={() => setStatus("")}
                type="button"
              >
                All
              </button>
              <button
                className={`chip ${status === "OPEN" ? "chipActive" : ""}`}
                onClick={() => setStatus("OPEN")}
                type="button"
              >
                Open
              </button>
              <button
                className={`chip ${status === "DONE" ? "chipActive" : ""}`}
                onClick={() => setStatus("DONE")}
                type="button"
              >
                Done
              </button>
              {(query || status) && (
                <button
                  className="chip"
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setStatus("");
                  }}
                >
                  Reset
                </button>
              )}
            </div>

            {err && (
              <div style={{ marginTop: 10, color: "#ffb4b4", fontWeight: 800 }}>
                {err}
              </div>
            )}

            {/* List */}
            <div className="taskList">
              {tasks === null && (
                <>
                  <div className="skeleton" />
                  <div className="skeleton" />
                  <div className="skeleton" />
                </>
              )}

              {tasks && tasks.length === 0 && (
                <div className="empty">
                  <div style={{ fontWeight: 900, color: "rgba(255,255,255,.85)" }}>
                    No tasks found
                  </div>
                  <div style={{ marginTop: 6 }}>
                    Create one above or change your filters.
                  </div>
                </div>
              )}

              {tasks?.map((t) => (
                <div key={t._id} className="task">
                  <div>
                    <div className="taskTitle">{t.title}</div>
                    <div className="taskMeta">
                      <span className={`pill ${t.status === "OPEN" ? "pillOpen" : "pillDone"}`}>
                        {t.status}
                      </span>
                      <span>Created: {formatTime(t.createdAt)}</span>
                      <span>Updated: {formatTime(t.updatedAt)}</span>
                    </div>
                  </div>

                  <div className="taskBtns">
                    <button className="btn" onClick={() => openEdit(t)} disabled={busy}>
                      Edit
                    </button>
                    <button className="btn btnDanger" onClick={() => onDelete(t._id)} disabled={busy}>
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Profile + KPIs */}
          <div className="panel">
            <div className="panelTitle">Profile</div>
            <div className="panelHint">
              Basic account details fetched from backend.
            </div>

            <div style={{ marginTop: 12 }}>
              <div style={{ fontWeight: 900 }}>{user?.name}</div>
              <div style={{ color: "var(--muted)", marginTop: 6 }}>{user?.email}</div>
              <div style={{ color: "var(--muted2)", marginTop: 10, fontSize: 12 }}>
                Roles: {(user?.roles || []).join(", ")}
              </div>
            </div>

            <div className="kpis">
              <div className="kpi">
                <div className="kpiLabel">Total</div>
                <div className="kpiValue">{stats.total}</div>
                <div className="kpiPill"><span className="dot" /> All tasks</div>
              </div>

              <div className="kpi">
                <div className="kpiLabel">Open</div>
                <div className="kpiValue">{stats.open}</div>
                <div className="kpiPill"><span className="dot dotWarn" /> Pending</div>
              </div>

              <div className="kpi">
                <div className="kpiLabel">Done</div>
                <div className="kpiValue">{stats.done}</div>
                <div className="kpiPill"><span className="dot dotGood" /> Completed</div>
              </div>
            </div>

            <div style={{ marginTop: 12, color: "var(--muted)", fontSize: 12 }}>
              Tip: Search is debounced (350ms) and filters update instantly.
            </div>
          </div>
        </div>
      </div>

      {/* Edit Drawer */}
      <Drawer
        open={Boolean(editing)}
        title="Edit Task"
        onClose={() => setEditing(null)}
      >
        <div style={{ display: "grid", gap: 10 }}>
          <label style={{ fontWeight: 900, fontSize: 12, color: "var(--muted)" }}>
            Title
          </label>
          <input
            className="input"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            placeholder="Task title"
          />

          <label style={{ fontWeight: 900, fontSize: 12, color: "var(--muted)" }}>
            Status
          </label>
          <select
            className="input"
            value={editStatus}
            onChange={(e) => setEditStatus(e.target.value)}
          >
            <option value="OPEN">OPEN</option>
            <option value="DONE">DONE</option>
          </select>

          <div style={{ display: "flex", gap: 10, marginTop: 6 }}>
            <button className="btn btnPrimary" onClick={saveEdit} disabled={busy}>
              {busy ? "Saving..." : "Save Changes"}
            </button>
            <button className="btn" onClick={() => setEditing(null)} disabled={busy}>
              Cancel
            </button>
          </div>
        </div>
      </Drawer>
    </div>
  );
}
