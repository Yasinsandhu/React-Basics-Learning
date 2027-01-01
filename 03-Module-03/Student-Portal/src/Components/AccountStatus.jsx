const AccountStatus = ({ isLoggedIn, setIsLoggedIn }) => {
  return (
    <div>
      <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
        {isLoggedIn ? "Logout" : "Login"}
      </button>

      <p>
        {isLoggedIn
          ? "Welcome! You are logged in."
          : "Please login to continue."}
      </p>
    </div>
  );
};

export default AccountStatus;
