// // Interactive Product Button

export const Product = () => {
  let isAvailable = true;
  function handlePurchase() {
    try {
      if (!isAvailable) {
        throw new Error("Product is out of stock!");
      } else {
        console.log("Product purchased successfully!");
      }
    } catch (error) {
      console.log(error.message);
    }
  }
  const handleToggle = () => {
    isAvailable = !isAvailable;
  };
  return (
    <div>
      <button
        onMouseOver={() => {
          console.log("Checking product...");
        }}
        onClick={handlePurchase}
      >
        Purchase
      </button>
      <button onClick={handleToggle}>Toggle</button>
    </div>
  );
};

// export const Product = () => {
//   let isAvailable = true;
//   function handlePurchase() {
//     try {
//       if (!isAvailable) {
//         throw new Error("Product is out of stock!");
//       } else {
//         console.log("Product purchased successfully!");
//       }
//     } catch (error) {
//       console.log(error.message);
//     }
//   }
//   const handleToggle = () => {
//     isAvailable = !isAvailable;
//   };
//   return (
//     <div>
//       <button
//         onMouseOver={() => {
//           console.log("Checking product...");
//         }}
//         onClick={handlePurchase}
//       >
//         Purchase
//       </button>
//       <button onClick={handleToggle}>Toggle Stock</button>
//     </div>
//   );
// };
