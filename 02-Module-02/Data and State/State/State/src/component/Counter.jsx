import React from "react";

export const Counter = () => {
  const [count, setCount] = React.useState(0);
  const handleIncrease = () => {
    return setCount(count + 1);
  };
  const handleDecrease = () => {
    return setCount(count - 1);
  };
  return (
    <div>
      <h1>{count}</h1>
      <button onClick={handleIncrease}> Increase</button>
      <button onClick={handleDecrease}> Decrease</button>
    </div>
  );
};
