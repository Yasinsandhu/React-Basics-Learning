export const StudentCard = ({ student: { id, name, age, marks, grade } }) => {
  return (
    <div>
      <p>
        {name} ID:{id}
        <>
          Age: {age} | Marks: {marks} | Grade: {grade} |{" "}
          {marks >= 50 ? "Pass" : "Fail"}
        </>
      </p>
    </div>
  );
};
