import TaskRow from "./TaskRow";

export default function TaskList({ tasks, onEdit, onDelete, busy }) {
  if (!tasks) return null;

  if (tasks.length === 0) {
    return (
      <div style={{ padding: 16, border: "1px dashed #bbb", borderRadius: 12 }}>
        <b>No tasks found.</b>
        <div style={{ opacity: 0.75, marginTop: 6 }}>
          Try changing search/filter or create a new task.
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: "grid", gap: 10 }}>
      {tasks.map((t) => (
        <TaskRow key={t._id} task={t} onEdit={onEdit} onDelete={onDelete} busy={busy} />
      ))}
    </div>
  );
}
