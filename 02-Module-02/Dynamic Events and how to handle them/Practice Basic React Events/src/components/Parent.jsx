import { Child } from "./Child";

// Parent and Child Event Handling

// export const Parent = () => {
//   function handleMessage() {
//     console.log("Hello from Parent!");
//   }
//   return <Child onClick={handleMessage} />;
// };

// export const Parent = () => {
//   function handleLike() {
//     console.log("You liked this post!");
//   }
//   return <Child onLike={handleLike} />;
// };

// export const Parent = () => {
//   function showNotification() {
//     console.log("New notification received!");
//   }
//   return <Child notify={showNotification} />;
// };

// export const Parent = () => {
//   function handleIncrease() {
//     console.log("Increase clicked!");
//   }
//   function handleDecrease() {
//     console.log("Decrease clicked!");
//   }

//   return <Child onIncrease={handleIncrease} onDecrease={handleDecrease} />;
// };

export const Parent = () => {
  let count = 0;
  function handleIncrease() {
    count++;
  }

  function handleDecrease() {
    count--;
  }

  return (
    <Child
      onCount={count}
      onIncrease={handleIncrease}
      onDecrease={handleDecrease}
    />
  );
};
