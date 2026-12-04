import { StudentProfile } from "./StudentProfile";

export const Dashboard = ({ student }) => {
  return (
    <div>
      <StudentProfile student={student} />
    </div>
  );
};
