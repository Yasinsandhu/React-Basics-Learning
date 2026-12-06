
export const StudentCard = ({ student }) => {
  return (
    <div className="student-card">
      <p>{student.name}</p>
      <p>Age:{student.age}</p>
      <p>Course:{student.course}</p>
      <p>Marks:{student.marks}</p>
      <p className={`result ${student.marks >= 60 ? "pass" : "fail"}`}>
        Result:{student.marks >= 60 ? "Pass" : "Fail"}
      </p>
      <p className={`status ${student.isActive ? "active" : "inactive"}`}>
        {student.isActive ? "Active" : "Inactive"}
      </p>
    </div>
  );
};
