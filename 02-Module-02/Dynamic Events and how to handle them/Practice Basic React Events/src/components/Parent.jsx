// Parent and Child Event Handling
// import { Child } from "./Child";

// export const Parent = () => {
//   function handleMessage() {
//     console.log("Hello from Parent!");
//   }
//   return <Child onClick={handleMessage} />;
// };

import { Child } from "./Child";

export const Parent = () => {
  function handleLike() {
    console.log("You liked this post!");
  }
  return <Child onLike={handleLike} />;
};
