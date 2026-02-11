export default function TaskRow({ task, onEdit, onDelete, busy }) {
  return (
    <div
      style={{
        padding: 12,
        border: "1px solid #ddd",
        borderRadius: 10,
        display: "flex",
        justifyContent: "space-between",
        gap: 12
      }}
    >
      <div>
        <div style={{ fontWeight: 700 }}>{task.title}</div>
        <div style={{ fontSize: 13, opacity: 0.7 }}>
          Status: {task.status} • Created: {new Date(task.createdAt).toLocaleString()}
        </div>
      </div>

      <div style={{ display: "flex", gap: 8 }}>
        <button disabled={busy} onClick={() => onEdit(task)}>Edit</button>
        <button disabled={busy} onClick={() => onDelete(task._id)}>Delete</button>
      </div>
    </div>
  );
}
