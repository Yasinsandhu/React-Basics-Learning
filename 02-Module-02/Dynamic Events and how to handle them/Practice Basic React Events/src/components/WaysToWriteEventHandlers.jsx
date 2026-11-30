// : Inline Anonymous Function (ES5).

export const InlineHandlerPractice = () => {
  return (
    <button
      onClick={function handleClick() {
        console.log(
          "First handler style works! => Inline Anonymous Function (ES5)",
        );
      }}
    >
      Click Me
    </button>
  );
};
