export default function Row({ task, deleteTask }) {
  if (!task) return null;

  const handleDelete = () => {
    if (deleteTask) deleteTask(task.id);
  };

  return (
    <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 8 }}>
      <span>{task.description}</span>
      <button onClick={handleDelete}>Delete</button>
    </div>
  );
}