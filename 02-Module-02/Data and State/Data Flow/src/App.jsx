import { Dog } from "./components/DogPuppyBowl/Dog";
import { Product } from "./components/ProductInfo/Product";
import { StudentsInfo } from "./components/StudentInfo/Students";
import { ProductsCatalog } from "./components/Mini Product Catalog/MiniProductCatalog";
import "./App.css";

function App() {
  return (
    <div>
      <Dog />;
      <Product />;
      <StudentsInfo />
      <ProductsCatalog />
    </div>
  );
}

export default App;
