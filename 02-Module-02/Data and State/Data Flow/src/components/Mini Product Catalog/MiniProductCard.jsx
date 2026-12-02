export const MiniProductCard = ({
  product: { name, price, category, discount, inStock },
}) => {
  let discountAmount = price * (discount / 100);
  let finalPrice = price - discountAmount;

  return (
    <div className="product-card">
      <p>Name:{name}</p>
      <p>Price: Rs {price.toLocaleString("en-PK")}</p>
      <p>Category:{category}</p>
      <p>
        {discount > 0 && (
          <span className="discount-badge">Discount: {discount}% OFF</span>
        )}
      </p>
      <p>
        {discount > 0 ? (
          <span>Final Price: {finalPrice}</span>
        ) : (
          <span>Price {price}</span>
        )}
      </p>

      {inStock ? (
        <span style={{ color: "green" }} className="stock-available">
          Available
        </span>
      ) : (
        <span style={{ color: "red" }} className="stock-unavailable">
          Out of Stock
        </span>
      )}
    </div>
  );
};
