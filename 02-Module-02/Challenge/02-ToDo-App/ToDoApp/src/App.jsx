// importing data
import initialTasks from "./data";
import TasksList from "./components/TasksList";
import { useState } from "react";

const App = () => {
  const [tasks, setTasks] = useState(initialTasks);

  const handleComplete = (id) => {
    setTasks(
      tasks.map((task) => {
        if (task.id === id) {
          return { ...task, isCompleted: true };
        }
        return task;
      }),
    );
  };

  const handleDelete = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const handleEdit = (id) => {
    setTasks(
      tasks.map((task) => {
        if (task.id === id) {
          return { ...task, isEditing: true };
        }
        return task;
      }),
    );
  };

  return (
    <div>
      <TasksList
        tasks={tasks}
        handleComplete={handleComplete}
        handleDelete={handleDelete}
        handleEdit={handleEdit}
      />
    </div>
  );
};

export default App;
