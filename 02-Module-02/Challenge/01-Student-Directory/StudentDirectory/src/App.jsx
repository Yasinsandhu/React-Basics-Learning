// importings
import students from "./data/Student";
import { StudentCard } from "./components/StudentCard";
import "./App.css";
import { useState } from "react";

const App = () => {
  const [filter, setFilter] = useState("all");
  return (
    <div>
      <div>
        <button onClick={() => setFilter("all")}>All Students</button>
        <button>Active Students</button>
        <button>Inactive Students</button>
      </div>
      <div className="students-container">
        {students.map((student) => (
          <StudentCard student={student} key={student.id} />
        ))}
      </div>
    </div>
  );
};

export default App;
