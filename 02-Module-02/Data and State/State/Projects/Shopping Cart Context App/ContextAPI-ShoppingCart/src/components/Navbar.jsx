import { useContext } from "react";
import { CartContext } from "./CartContext";

export const Navbar = () => {
  const cartItem = useContext(CartContext);
  return (
    <div>
      <h1>Shopping Cart</h1>
      <p>{cartItem}</p>
    </div>
  );
};
