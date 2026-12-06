import './App.css'
import { ProductCard } from "./components/product-card.js";
import { products } from "./data/data.js";

type AppFnTypes = {
  products: object,
  index: number
}

function App() {
  return (
    <>
      <div className="container">
        <ul className="cards-list">
          {products.map((product:AppFnTypes, index:AppFnTypes) => {
            return <ProductCard props={product} key={index} />;
          })}
        </ul>
      </div>
    </>
  );
}

export default App;
