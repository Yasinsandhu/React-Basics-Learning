import { StudentDetails } from "./StudentDetails";

export const StudentProfile = ({ student }) => {
  return (
    <div>
      <StudentDetails student={student} />
    </div>
  );
};
