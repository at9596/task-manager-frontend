import './App.css';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';
import { useState } from 'react';
function App() {
  const [tasks, setTasks] = useState([]);
  const handleTaskCreated = (newTask) => {
    setTasks(prev => [...prev, newTask]);
  };
  return (
    <div className="App">
      <h1> Task Manager</h1>
      <TaskForm onTaskCreated={handleTaskCreated} />
      <TaskList tasks= {tasks} setTasks = {setTasks}/>
      
    </div>
  );
}

export default App;
