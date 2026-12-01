export const MiniProductCard = ({
  product: { name, price, category, discount, inStock },
}) => {
  let discountAmount = price * (discount / 100);
  let finalPrice = price - discountAmount;

  return (
    <div>
      <p>Name:{name}</p>
      <p>Price: Rs {Math.trunc(price.toLocaleString("en-PK"))}</p>
      <p>Category:{category}</p>
      <p>
        {discount > 0 && (
          <span className="discount-badge">Discount: {discount}% OFF</span>
        )}
      </p>
      <p>Final Price: {Math.trunc(finalPrice.toLocaleString("en-PK"))}</p>
      {inStock ? (
        <span style={{ color: "green" }}>Available</span>
      ) : (
        <span style={{ color: "red" }}>Out of Stock</span>
      )}
    </div>
  );
};
