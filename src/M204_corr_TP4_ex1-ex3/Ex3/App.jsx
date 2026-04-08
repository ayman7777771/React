import { useState } from "react";
import NewTache from "./NewTache";
import ListTache from "./ListTache";

const App = () => {
  const [tasks, setTasks] = useState([]);

  const addTask = (description) => {
    if (description.trim() === "") return;
    const newTask = {
      id: Date.now(),
      description,
      completed: false,
    };
    setTasks([...tasks, newTask]);
  };

  const toggleTask = (id, checked) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: checked } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const clearCompleted = () => {
    setTasks(tasks.filter((task) => !task.completed));
  };

  const nonCompletedCount = tasks.filter((t) => !t.completed).length;

  return (
    <div className="container align-content-center">
      <h1>Gestion des Tâches</h1>
      <p>Nombre de tâches non terminées : {nonCompletedCount}</p>

      <NewTache onAdd={addTask} />
      <button onClick={clearCompleted}>Effacer les tâches terminées</button>

      <ListTache
        tasks={tasks}
        onToggle={toggleTask}
        onDelete={deleteTask}
      />
    </div>
  );
};

export default App;
