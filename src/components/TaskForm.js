import { useState } from "react";
import api from "../services/api";
import { ENDPOINTS } from "../services/constants";

function TaskForm({ onTaskCreated }) {

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const submitTask = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError(null);

      const res = await api.post(ENDPOINTS.TASKS, {
        task: { title, description }
      });

      
      setTitle("");
      setDescription("");

      if (onTaskCreated) {
        onTaskCreated(res.data);
      }

    } catch (err) {
      console.error("Create failed:", err);
      setError("Failed to create task");
    } finally{
       setLoading(false); 
    }
  };

  return (
    <form onSubmit={submitTask}>
      <input
        placeholder="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button disabled={loading}>
        {loading ? "Adding..." : "Add Task"}
      </button>

      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );
}

export default TaskForm;