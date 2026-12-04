import './App.css'
import { ProductCard } from "./components/product-card";
import { products } from "./data/data.js";

function App() {
  return (
    <>
      <div className="container">
        <ul className="cards-list">
          {products.map((product, index) => {
            return <ProductCard props={product} key={index} />;
          })}
        </ul>
      </div>
    </>
  );
}

export default App;
