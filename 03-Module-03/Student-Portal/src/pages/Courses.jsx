const Courses = ({ isLoggedIn }) => {
  return (
    <div>{isLoggedIn ? "Course 1 and 2" : "Please login to view courses"}</div>
  );
};

export default Courses;
