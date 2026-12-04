// export const MealsList = ({ meals, onMealEaten }) => {
//   return (
//     <ul>
//       {meals.map((meal) => (
//         <li key={meal}>
//           {meal} <button onClick={() => onMealEaten(meal)}>Mark Eaten</button>
//         </li>
//       ))}
//     </ul>
//   );
// };

// === Meal List === //
export const MealsList = ({ meals, onEaten }) => {
  return (
    <div>
      {/* //Showing Meals as a list */}
      <ul>
        {meals.map((meal) => (
          <li key={meal}>
            {meal} <button onClick={() => onEaten(meal)}>Mark Eaten</button>
          </li>
        ))}
      </ul>
    </div>
  );
};
