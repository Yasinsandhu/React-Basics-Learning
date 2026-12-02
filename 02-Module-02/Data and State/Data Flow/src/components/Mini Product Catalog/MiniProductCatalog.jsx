import { MiniProductCard } from "../Mini Product Catalog/MiniProductCard";

export const ProductsCatalog = () => {
  const products = [
    {
      id: 1,
      name: "Wireless Noise-Canceling Headphones",
      price: 199.99,
      category: "Electronics",
      discount: 15, // percentage
      inStock: true,
    },
    {
      id: 2,
      name: "Mechanical Gaming Keyboard",
      price: 89.5,
      category: "Electronics",
      discount: 0,
      inStock: true,
    },
    {
      id: 3,
      name: "Cotton Crewneck T-Shirt",
      price: 24.99,
      category: "Apparel",
      discount: 10,
      inStock: false,
    },
    {
      id: 4,
      name: "Stainless Steel Water Bottle",
      price: 18.0,
      category: "Home & Kitchen",
      discount: 5,
      inStock: true,
    },
    {
      id: 5,
      name: "Running Shoes",
      price: 120.0,
      category: "Footwear",
      discount: 20,
      inStock: true,
    },
    {
      id: 6,
      name: "Leather Wallet",
      price: 45.0,
      category: "Accessories",
      discount: 0,
      inStock: false,
    },
  ];

  let outOfStock = products.filter((eachProduct) => !eachProduct.inStock);

  return (
    <div className="catalog-container">
      <h2 className="catalog-title">Products List</h2>
      <div className="catalog-summary">
        <h4>Total Products: {products.length}</h4>
        <h5>{outOfStock.length} Products are out of stock</h5>
      </div>
      <div className="product-grid">
        {products.map((product) => (
          <div key={product.id}>
            <MiniProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  );
};
