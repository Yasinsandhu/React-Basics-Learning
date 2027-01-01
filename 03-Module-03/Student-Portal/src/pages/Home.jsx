const Home = ({ isLoggedIn }) => {
  return (
    <div>
      {isLoggedIn ? "Welcome to Student Portal!" : "Please login to continue."}
    </div>
  );
};

export default Home;
