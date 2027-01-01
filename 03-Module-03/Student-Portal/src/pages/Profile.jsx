const Profile = ({ isLoggedIn }) => {
  return (
    <div>
      {isLoggedIn
        ? "Welcome to your profile!"
        : "Please login to view your profile."}
    </div>
  );
};

export default Profile;
