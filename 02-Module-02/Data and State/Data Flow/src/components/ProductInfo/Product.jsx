import { ProductCard } from "./ProductCard";

export const Product = () => {
  let product = {
    name: "Keyboard",
    price: "2999",
    category: "Accessories",
  };

  return <ProductCard product={product} />;
};
