// importings
import students from "./data/Student";
import { StudentCard } from "./components/StudentCard";
import "./App.css";
import { useState } from "react";

const App = () => {
  const [filter, setFilter] = useState("all");

  // search State
  const [searchTerm, setSearchTerm] = useState("");

  const filteredStudents = students.filter((student) => {
    if (!student.name.toLowerCase().includes(searchTerm.toLowerCase())) {
      return false;
    }
    if (filter === "all") {
      return true;
    }
    if (filter === "active") {
      return student.isActive === true;
    }
    if (filter === "inactive") {
      return student.isActive === false;
    }
    return false;
  });
  return (
    <div>
      <div>
        <input
          type="text"
          placeholder="Search students..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />
      </div>
      <div>
        <button onClick={() => setFilter("all")}>All Students</button>
        <button onClick={() => setFilter("active")}>Active Students</button>
        <button onClick={() => setFilter("inactive")}>Inactive Students</button>
      </div>
      <div className="students-container">
        {filteredStudents.map((student) => (
          <StudentCard student={student} key={student.id} />
        ))}
      </div>
    </div>
  );
};

export default App;
