export const StudentDetails = ({ student }) => {
  return (
    <div>
      <p>Student: {student.name} </p>
      <p>Age: {student.age} </p>
      <p>Course: {student.course} </p>
      <p>Email: {student.email} </p>
    </div>
  );
};
