import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import useTaskStore from "../store/taskStore";

function TaskDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { tasks, fetchTasks, updateTask } = useTaskStore();

  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("todo");
  const [priority, setPriority] = useState("medium");

  useEffect(() => {
    fetchTasks();
  }, []);

  useEffect(() => {
    const task = tasks.find((t) => t._id === id);

    if (task) {
      setTitle(task.title);
      setStatus(task.status);
      setPriority(task.priority);
    }
  }, [tasks, id]);

  const handleUpdate = async (e) => {
    e.preventDefault();

    await updateTask(id, {
      title,
      status,
      priority,
    });

    navigate("/dashboard");
  };

  return (
    <div>
      <h1>Edit Task</h1>

      <form onSubmit={handleUpdate}>
        <input value={title} onChange={(e) => setTitle(e.target.value)} />

        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="todo">Todo</option>
          <option value="inprogress">In Progress</option>
          <option value="done">Done</option>
        </select>

        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        <button type="submit">Update</button>
      </form>
    </div>
  );
}

export default TaskDetail;
