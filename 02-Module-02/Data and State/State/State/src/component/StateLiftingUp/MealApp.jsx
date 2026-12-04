// import { useState } from "react";
// import { MealsList } from "./MealsList";
// import { Counter } from "./Counter";

// const { useState } = require("react");

// export const MealApp = () => {
//   const [meals, setMeals] = useState(["Breakfast", "Lunch", "Dinner"]);

//   const handleMealEaten = (mealToRemove) => {
//     setMeals(meals.filter((meal) => meal !== mealToRemove));
//   };

//   return (
//     <div>
//       <h1>My Daily Meals</h1>
//       <MealsList meals={meals} onMealEaten={handleMealEaten} />
//       <Counter meals={meals} />
//     </div>
//   );
// };

// Importing React State
import { useState } from "react";
// Importing MealList
import { MealsList } from "./MealsList";
// Importing Counter
import { Counter } from "./Counter";

export const MealApp = () => {
  const [meals, setMeals] = useState(["Breakfast", "Lunch", "Dinner"]);

  const handleMealEaten = (mealToRemove) => {
    setMeals(meals.filter((meal) => meal !== mealToRemove));
  };

  return (
    <div>
      {/* Display Heading */}
      <h3>This is my Meal list</h3>

      {/* Passing meals data as Props to MealList */}
      <MealsList meals={meals} onEaten={handleMealEaten} />

      {/* Passing meals array as props to counter to get length of items contained by meals */}
      <Counter totalMeals={meals} />
    </div>
  );
};
