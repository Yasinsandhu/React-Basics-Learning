import { useState } from "react";
import { MealsList } from "./MealsList";
import { Counter } from "./Counter";

export const MealApp = () => {
  const [meals, setMeals] = useState(["Breakfast", "Lunch", "Dinner"]);

  const handleMealEaten = () => {

  };

  
  return (
    <div>
      <h1>My Daily Meals</h1>
      <MealsList meals={meals} />
      <Counter meals={meals} />
    </div>
  );
};
