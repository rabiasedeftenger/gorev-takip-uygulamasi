export default function TaskForm({ newTask, setNewTask, addTask }) {
  return (
    <div className="card p-3 shadow-sm mb-4">
      <div className="d-flex gap-2">
        <input
          type="text"
          className="form-control"
          placeholder="Yeni görev ekle"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <button className="btn btn-primary" onClick={addTask}>
          Ekle
        </button>
      </div>
    </div>
  );
}