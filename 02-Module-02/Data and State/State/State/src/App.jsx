// import { Counter } from "./component/Counter";
// import { MealApp } from "./component/StateLiftingUp/MealApp";
import { useState } from "react";
import { Dashboard } from "./component/PropDrilling/Dashboard";

function App() {
  const [student, setStudent] = useState({
    name: "Saad",
    age: 22,
    course: "React Development",
    email: "saad@example.com",
  });

  return (
    <div>
      <Dashboard student={student} />
    </div>
  );
}

export default App;
