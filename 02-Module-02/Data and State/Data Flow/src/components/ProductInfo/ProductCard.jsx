export const ProductCard = ({ product }) => {
  return (
    <div>
      <h3>Product</h3>
      <p>Name: {product.name}</p>
      <p>Price: {product.price}</p>
      <p>Category: {product.category}</p>
    </div>
  );
};
