import './App.css'
import { ProductCard } from "./components/product-card.js";
import { products } from "./data/data.ts";
import css from './components/product-card.module.css'

function App() {
  return (
    <>
      <div className="container">
        <ul className={css.cardsList}>
          {products.map((product) => {
            return <ProductCard product={product} key={product.id} />;
          })}
        </ul>
      </div>
    </>
  );
}

export default App;
