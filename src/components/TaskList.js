import { useEffect, useState } from "react";
import api from "../services/api";
import { ENDPOINTS } from "../services/constants";

function TaskList({ tasks, setTasks }) {

  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

useEffect(() => {
  const fetchTasks = async () => {
    try {
      const res = await api.get(ENDPOINTS.TASKS);
      setTasks(res.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load tasks");
    } finally {
      setLoading(false);
    }
  };

  fetchTasks();
}, [setTasks]);

  const deleteTask = async (id) => {
    try {
      await api.delete(`${ENDPOINTS.TASKS}/${id}`);

      setTasks(prevTasks =>
        prevTasks.filter(task => task.id !== id)
      );

    } catch (err) {
      console.error("Delete failed", err);
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h2>Tasks</h2>

      {tasks.length === 0 ? (
        <p>No tasks available</p>
      ) : (
        tasks.map(task => (
          <div key={task.id}>
            <h4>{task.title}</h4>
            <p>{task.description}</p>

            <button onClick={() => deleteTask(task.id)}>
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default TaskList;