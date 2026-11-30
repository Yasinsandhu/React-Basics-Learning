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
    let isOn = false
    
}