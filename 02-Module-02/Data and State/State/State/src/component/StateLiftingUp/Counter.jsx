// export const Counter = ({ meals }) => {
//   return (
//     <div>
//       <p>Remaining Meals: {meals.length}</p>
//       {meals.length === 0
//         ? "All meals completed!"
//         : "You still have meals to eat."}
//     </div>
//   );
// };

// === Counter === //

export const Counter = ({ totalMeals }) => {
  return (
    <div>
      <h3>Total Meals:{totalMeals.length}</h3>
    </div>
  );
};
