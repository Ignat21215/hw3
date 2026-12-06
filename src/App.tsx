import './App.css'
import { ProductCard } from "./components/product-card.js";
import { products } from "./data/data.ts";

function App() {
  return (
    <>
      <div className="container">
        <ul className="cards-list">
          {products.map((product) => {
            return <ProductCard product={product} key={product.id} />;
          })}
        </ul>
      </div>
    </>
  );
}

export default App;
