export const Counter = ({ meals }) => {
  return (
    <div>
      <p>Remaining Meals: {meals.length}</p>
      {meals.length === 0
        ? "All meals completed!"
        : "You still have meals to eat."}
    </div>
  );
};
