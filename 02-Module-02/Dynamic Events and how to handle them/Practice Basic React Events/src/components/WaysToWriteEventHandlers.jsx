// : Inline Anonymous Function (ES5).

// export const InlineHandlerPractice = () => {
//   return (
//     <button
//       onClick={function () {
//         console.log(
//           "First handler style works! => Inline Anonymous Function (ES5)",
//         );
//       }}
//     >
//       Click Me
//     </button>
//   );
// };

// export const InlineHandlerPractice = () => {
//   return (
//     <button
//       onClick={function () {
//         console.log("AnonymousFunction: Saad Sandhu Here");
//       }}
//     >
//       Show Me Name
//     </button>
//   );
// };

export const InlineHandlerPractice = () => {
  return (
    <button
      onClick={function () {
        console.log("This is Inline Anonymous Function ES5");
      }}
    >
      Button for Inline Anonymous Function (ES5)
    </button>
  );
};

// export const InlineHandlerPractice = () => {
//   return (
//     <button
//       onDoubleClick={function () {
//         alert("Alert with Anonymous Function (ES6)");
//       }}
//     >
//       Show Alert
//     </button>
//   );
// };

//*******************************************//

// Inline Arrow Function (ES6)

// export const InlineArrowPractice = () => {
//   return (
//     <button
//       onClick={() => {
//         console.log("Second handler style works!");
//       }}
//     >
//       Click me
//     </button>
//   );
// };

// export const InlineArrowPractice = () => {
//   return (
//     <button
//       onMouseOver={() => {
//         alert("This is Inline Arrow Function");
//       }}
//     >
//       Inline Arrow Function ES6
//     </button>
//   );
// };

export const InlineArrowPractice = () => {
  return (
    <button
      style={{ backgroundColor: "Green" }}
      onClick={() => {
        console.log("This is Inline Anonymous Function (ES5)");
      }}
    >
      Inline Anonymous Arrow Function (ES6){" "}
    </button>
  );
};

// ========================================//

// Function Declaration

// export const FunctionDeclarationPractice = () => {
//   function handleClick() {
//     console.log("Third handler style works!");
//   }

//   return <button onClick={handleClick}>Click me</button>;
// };

export const FunctionDeclarationPractice = () => {
  function handleClick() {
    console.log("This is normal JS Function Declaration");
  }

  return (
    <button style={{ backgroundColor: "Black" }} onClick={handleClick}>
      Function Declaration
    </button>
  );
};

// ========================================== //
// // Function Expression (ES6)

// export const FunctionExpressionPractice = () => {
//   const handleClick = () => {
//     console.log("Fourth handler style works!");
//   };

//   return (
//     <button style={{ backgroundColor: "pink" }} onClick={handleClick}>
//       Click me
//     </button>
//   );
// };

export const FunctionExpressionPractice = () => {
  const handleClick = () => {
    console.log("This event is handled by Function Expression ES6");
  };
  return <button onClick={handleClick}>Function Expression ES6</button>;
};
