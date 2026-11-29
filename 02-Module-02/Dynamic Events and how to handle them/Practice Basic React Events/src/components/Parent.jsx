// Parent and Child Event Handling
import { Child } from "./Child";

export const Parent = () => {
  function handleMessage() {
    console.log("Hello from Parent!");
  }
  return <Child onClick={handleMessage} />;
};
