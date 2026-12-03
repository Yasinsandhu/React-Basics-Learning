export const MealApp = () => {
  let meals = ["Breakfast", "Lunch", "Dinner"];
  return (
    <div>
      <h1>My Daily Meals</h1>;
      <ul>
        {meals.map((meal) => (
          <li key={meal}>{meal}</li>
        ))}
      </ul>
    </div>
  );
};
