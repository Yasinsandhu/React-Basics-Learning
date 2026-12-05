// importing userContext from userContext.jsx
import { UserContext } from "./component/ContextAPI/userContext";

// importing navbar jsx
import { Navbar } from "./component/ContextAPI/Navbar";

// importin Profile jsx
import { Profile } from "./component/ContextAPI/Profile";

function App() {
  const user = {
    username: "Eshal",
    age: 22,
  };

  return (
    <div>
      <UserContext.Provider value={user}>
        <div>
          <h1>User Profile</h1>
          <Navbar />
          <Profile />
        </div>
      </UserContext.Provider>
    </div>
  );
}

export default App;
