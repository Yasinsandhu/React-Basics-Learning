import React from "react";

export const Counter = () => {
  const [count, setCount] = React.useState(0);
  const handleIncrease = () => {
    return setCount(count + 1);
  };
  const handleDecrease = () => {
    if (count > 0) {
      return setCount(count - 1);
    }
  };
  const handleReset = () => {
    return setCount(0);
  };

  const handleIncreaseByFive = () => {
    return setCount(count + 5);
  };

  const handleDecreaseByFive = () => {
    if (count > 4) {
      return setCount(count - 5);
    }
  };

  return (
    <div>
      <h1>{count}</h1>
      <p>{count === 0 ? "Counter is at zero" : "Counter is running"}</p>
      <button onClick={handleIncrease}> Increase</button>
      <button onClick={handleIncreaseByFive}> Increase by 5</button>
      <button onClick={handleDecrease}> Decrease</button>
      <button onClick={handleDecreaseByFive}> Decrease by 5</button>
      <button onClick={handleReset}> Reset</button>
    </div>
  );
};
