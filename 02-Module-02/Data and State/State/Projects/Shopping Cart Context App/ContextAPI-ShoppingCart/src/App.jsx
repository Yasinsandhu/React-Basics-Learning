import { useState } from "react";
import { CartContext } from "./components/CartContext";
import { Navbar } from "./components/Navbar";
import { CartDetails } from "./components/CartDetails";

function App() {
  const [cartItems, setCartItems] = useState(0);

  const handleAddToCart = () => {
    return setCartItems(cartItems + 1);
  };
  const handleRemoveFromCart = () => {
    if (cartItems > 0) return setCartItems(cartItems - 1);
  };
  const handleReset = () => {
    return setCartItems(0);
  };

  return (
    <div>
      <CartContext.Provider value={cartItems}>
        {/* Your app content */}
        <Navbar />
        <CartDetails />
        <button onClick={handleAddToCart}>Add to Cart</button>
        <button onClick={handleRemoveFromCart}>Remove from Cart</button>
        <button onClick={handleReset}>Reset</button>
      </CartContext.Provider>
    </div>
  );
}

export default App;
