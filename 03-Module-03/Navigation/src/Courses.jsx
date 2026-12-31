function CourseStatus() {
  const isLoggedIn = true;
  if (isLoggedIn) {
    return <h1>You are enrolled in this course</h1>;
  } else {
    return <h1>Please enroll first</h1>;
  }
}
