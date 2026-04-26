import { useState } from "react";
import TaskForm from "../Components/TaskForm";
import TaskList from "../Components/TaskList";
import { initialTasks } from "../Interfaces/task";

export default function Home() {
  const [tasks, setTasks] = useState(initialTasks);
  const [newTask, setNewTask] = useState("");
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  const addTask = () => {
    if (newTask.trim() === "") return;

    const task = {
      id: Date.now(),
      text: newTask,
      done: false,
    };

    setTasks([...tasks, task]);
    setNewTask("");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const startEdit = (task) => {
    setEditId(task.id);
    setEditText(task.text);
  };

  const saveEdit = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, text: editText } : task
      )
    );
    setEditId(null);
    setEditText("");
  };

  const toggleDone = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  };

  return (
    <div className="container py-5">
      <div className="mx-auto" style={{ maxWidth: "700px" }}>
        <h1 className="text-center mb-4">Görev Takip Uygulaması</h1>

        <TaskForm
          newTask={newTask}
          setNewTask={setNewTask}
          addTask={addTask}
        />

        <TaskList
          tasks={tasks}
          editId={editId}
          editText={editText}
          setEditText={setEditText}
          startEdit={startEdit}
          saveEdit={saveEdit}
          deleteTask={deleteTask}
          toggleDone={toggleDone}
        />
      </div>
    </div>
  );
}