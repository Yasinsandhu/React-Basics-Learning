import { StudentCard } from "./StudentCard";

export const StudentsInfo = () => {
  const students = [
    {
      id: 1,
      name: "Ali Raza",
      age: 20,
      marks: 48,
      grade: "A",
    },
    {
      id: 2,
      name: "Ayesha Khan",
      age: 19,
      marks: 94,
      grade: "A+",
    },
    {
      id: 3,
      name: "Usman Tariq",
      age: 21,
      marks: 76,
      grade: "B",
    },
    {
      id: 4,
      name: "Fatima Noor",
      age: 20,
      marks: 82,
      grade: "A",
    },
    {
      id: 5,
      name: "Bilal Ahmed",
      age: 22,
      marks: 65,
      grade: "C",
    },
  ];

  return (
    <div>
      {students.map((student) => (
        <div key={student.id}>
          <StudentCard student={student} />
        </div>
      ))}
    </div>
  );
};
