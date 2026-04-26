export default function TaskList({
  tasks,
  editId,
  editText,
  setEditText,
  startEdit,
  saveEdit,
  deleteTask,
  toggleDone,
}) {
  return (
    <div className="card p-3 shadow-sm">
      <h4 className="mb-3 text-center">Görev Listesi</h4>

      {tasks.length === 0 ? (
        <p className="text-muted">Henüz görev yok.</p>
      ) : (
        <ul className="list-group">
          {tasks.map((task) => (
            <li
              key={task.id}
              className="list-group-item d-flex justify-content-between align-items-center"
            >
              <div className="d-flex align-items-center gap-2 flex-grow-1">
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={() => toggleDone(task.id)}
                />

                {editId === task.id ? (
                  <input
                    type="text"
                    className="form-control"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                  />
                ) : (
                  <span
                    style={{
                      textDecoration: task.done ? "line-through" : "none",
                    }}
                  >
                    {task.text}
                  </span>
                )}
              </div>

              <div className="d-flex gap-2 ms-3">
                {editId === task.id ? (
                  <button
                    className="btn btn-success btn-sm"
                    onClick={() => saveEdit(task.id)}
                  >
                    Kaydet
                  </button>
                ) : (
                  <button
                    className="btn btn-warning btn-sm"
                    onClick={() => startEdit(task)}
                  >
                    Güncelle
                  </button>
                )}

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteTask(task.id)}
                >
                  Sil
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}