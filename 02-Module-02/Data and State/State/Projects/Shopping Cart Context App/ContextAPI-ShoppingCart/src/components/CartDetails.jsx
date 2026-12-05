// Imports useContext and CartContext.
import { useContext } from "react";
import { CartContext } from "./CartContext";

// Reads the cart count from Context
export const CartDetails = () => {
  const count = useContext(CartContext);
  return (
    <div>
      <p>Total Cart Items: {count}</p>
    </div>
  );
};

// Displays: Total Cart Items: [count]
