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
export const DoubleClickPractice = () => {
  function handleDoubleClick() {
    console.log("Button was double-clicked!");
  }
  return <button onDoubleClick={handleDoubleClick}>Double Click Me</button>;
};

// Keyboard Events
export const KeyboardEvents = () => {
  function handleKeyDown() {
    console.log("A key was pressed!");
  }
  function handleKeyUp() {
    console.log("A key was released!");
  }
  return <input onKeyDown={handleKeyDown} onKeyUp={handleKeyUp} type="text" />;
};

// Combine Multiple Events
export const EventChallenge = () => {
  function handleClick() {
    console.log("Button clicked!");
  }
  function handleMouseOver() {
    console.log("Mouse entered!");
  }
  function handleDoubleClick() {
    console.log("Button double-clicked!");
  }
  function handleMouseLeft() {
    console.log("Mouse left!");
  }

  return (
    <button
      onClick={handleClick}
      onMouseOver={handleMouseOver}
      onDoubleClick={handleDoubleClick}
      onMouseLeave={handleMouseLeft}
    >
      Interactive Button
    </button>
  );
};
