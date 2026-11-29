// Goal: Write a React event handler independently and connect it to a button.

// Click Event
export const AddCart = () => {
  function handleClick() {
    console.log("Product added to cart!");
  }

  return <button onClick={handleClick}>Add to Cart</button>;
};

// Mouse Hover Event
export const MousePractice = () => {
  function handleMouseHover() {
    console.log("Mouse Entered!");
  }
  function handleMouseLeave() {
    console.log("Mouse Left!");
  }

  return (
    <button onMouseOver={handleMouseHover} onMouseLeave={handleMouseLeave}>
      Hover Over Me
    </button>
  );
};

// Double Click Event
