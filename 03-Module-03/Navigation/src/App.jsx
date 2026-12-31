import { Route, Routes } from "react-router-dom";
import Navbar from "./Navbar";
import React from "react";
import Home from "./Home";
import Courses from "./Courses";
import Profile from "./Profile";

const App = () => {
  function IsPremium() {
    return <h2>Welcome Premium User!</h2>;
  }

  function FreeUser() {
    return <h2>Welcome Free User!</h2>;
  }

  const AccountStatus = (props) => {
    if (IsPremium) {
      return <IsPremium />;
    } else {
      return <FreeUser />;
    }
  };

  return (
    <div>
      <AccountStatus isPremium={true} />

      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Courses" element={<Courses />} />
        <Route path="/Profile" element={<Profile />} />
      </Routes>
    </div>
  );
};

export default App;
