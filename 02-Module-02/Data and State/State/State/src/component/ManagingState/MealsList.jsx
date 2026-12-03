export const MealsList = ({ meals }) => {
  return (
    <ul>
      {meals.map((meal) => (
        <li key={meal}>{meal}</li>
      ))}
    </ul>
  );
};
