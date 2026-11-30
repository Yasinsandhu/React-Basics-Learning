export const MiniProductCard = ({
  product: { id, name, price, category, discount, inStock },
}) => {
  return (
    <div>
      <p>Name:{name}</p>
      <p>Price:{price}</p>
      <p>Category:{category}</p>
      <p>Discount: {discount}%</p>
    </div>
  );
};
