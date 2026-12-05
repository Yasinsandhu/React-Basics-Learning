// importing userContext from userContext.jsx
import { UserContext } from "./component/ContextAPI/userContext";

function App() {
  const user = {
    username: "Saad",
    age: 22,
  };

  return (
    <UserContext.Provider value={user}>
      <div>
        <h1>User Profile</h1>
      </div>
    </UserContext.Provider>
  );
}

export default App;
