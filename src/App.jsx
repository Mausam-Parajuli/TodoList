import { useState, useEffect } from 'react'
import './App.css'
import logo from "./assets/logo.svg" // Replace with your logo path

// Header component with title
function Head() {
  return (
    <div className="header">
      <img src={logo} alt="Todo Logo" className="logo" />
      <div className="title">
        <h1>Todo List</h1>
        <h2>Track your Workload</h2>
      </div>
    </div>
  )
}

// Task Input to add new tasks
function TaskInput({ tasks, setTasks }) {
  const [task, setTask] = useState("")

  const handleChange = (event) => {
    setTask(event.target.value)
  }

  const addTask = () => {
    if (task.trim() === "") return; // Don't add empty tasks
    const newTasks = [...tasks, { task, completed: false }];
    setTasks(newTasks);
    setTask(""); // Clear input after adding
  }

  return (
    <div className="task-input">
      <input 
        type="text" 
        value={task} 
        onChange={handleChange}
        placeholder="Enter Task"
      />
      <button onClick={addTask}>Add Task</button>
    </div>
  )
}

// Task List to display tasks
function DisplayTask({ tasks, setTasks }) {
  const toggleCompletion = (index) => {
    const updatedTasks = [...tasks];
    updatedTasks[index].completed = !updatedTasks[index].completed;
    setTasks(updatedTasks);
  }

  const deleteTask = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  }

  return (
    <ul className="task-list">
      {tasks.map((task, index) => (
        <li key={index} className={`task-item ${task.completed ? 'completed' : ''}`}>
          <input 
            type="checkbox" 
            checked={task.completed} 
            onChange={() => toggleCompletion(index)} 
          />
          <span>{task.task}</span>
          <button onClick={() => deleteTask(index)} className="delete-btn">X</button>
        </li>
      ))}
    </ul>
  )
}

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks)); // Save tasks to localStorage
  }, [tasks]);

  return (
    <div className="app">
      <Head />
      <TaskInput tasks={tasks} setTasks={setTasks} />
      <DisplayTask tasks={tasks} setTasks={setTasks} />
    </div>
  )
}

export default App;
