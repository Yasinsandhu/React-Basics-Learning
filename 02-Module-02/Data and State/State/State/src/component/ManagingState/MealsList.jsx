export const MealsList = ({ meals, onMealEaten }) => {
  return (
    <ul>
      {meals.map((meal) => (
        <li key={meal}>
          {meal} <button onClick={() => onMealEaten(meal)}>Mark Eaten</button>
        </li>
      ))}
    </ul>
  );
};
