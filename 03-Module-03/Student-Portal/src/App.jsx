import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import Courses from "./pages/Courses";
import Navbar from "./Components/Navbar";
import AccountStatus from "./Components/AccountStatus";

const App = () => {
  return (
    <div>
      <Navbar />
      <AccountStatus />
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </div>
  );
};

export default App;
