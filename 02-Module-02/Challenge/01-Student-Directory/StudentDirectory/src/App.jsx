// importing Students data
import students from "./components/Student";

const App = () => {
  return (
    <div>
      {students.map((student) => (
        <h2>{student.name}</h2>
      ))}
    </div>
  );
};

export default App;
