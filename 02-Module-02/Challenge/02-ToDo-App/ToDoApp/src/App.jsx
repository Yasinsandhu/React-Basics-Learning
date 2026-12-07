// importing data
import initialTasks from "./data";
import TasksList from "./components/TasksList";
import { useState } from "react";

const App = () => {
  const [tasks, setTasks] = useState(initialTasks);

const handleComplete =() => {
  
}
  return (
    <div>
      <TasksList tasks={tasks} />
    </div>
  );
};

export default App;
