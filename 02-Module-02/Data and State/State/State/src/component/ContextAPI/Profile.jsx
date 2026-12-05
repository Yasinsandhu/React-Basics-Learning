import { useContext } from "react";

import { UserContext } from "./userContext";

export const Profile = () => {
  const user = useContext(UserContext);
  return (
    <div>
      <h2>
        {user.username} {user.age}
      </h2>
    </div>
  );
};
