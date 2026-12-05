// Import text insdie navbar to Read data
import { useContext } from "react";

// Importing userContext fro userContext.jsx
import { UserContext } from "./userContext";

export const Navbar = () => {
  const user = useContext(UserContext);
  return (
    <nav>
      <h2>{user.username}</h2>
    </nav>
  );
};
