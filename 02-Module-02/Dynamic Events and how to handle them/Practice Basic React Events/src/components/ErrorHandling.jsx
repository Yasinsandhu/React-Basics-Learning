// Error Handling

export const LoginPractice = () => {
  const handleClick = () => {
    try {
      let userName = "Saad";
      if (userName === "") {
        throw new Error("Username is required!");
      }
      console.log(userName);
    } catch (error) {
      console.log(error.message);
    }
  };
  return <button onClick={handleClick}>Login</button>;
};

// TogglePractice
export const TogglePractice = () => {
  let isOn = false;

  const handleToggle = () => {
    isOn = !isOn;
    if (isOn) {
      console.log("ON");
    } else {
      console.log("OFF");
    }
  };
  return <button onClick={handleToggle}>Click me</button>;
};
