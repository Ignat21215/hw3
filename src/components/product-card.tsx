import type {productsType } from "../data/data";
import css from './product-card.module.css'

type ProductCardProps = {
  product: productsType;
};

export const ProductCard = ({ product }: ProductCardProps) => {
  const newPrice = product.price - (product.price / 100) * product.discount;
  return (
    <li className={css.card}>
      <img src={product.image} alt={product.image} className={css.cardImg} />
      <h3 className={css.cardName}>{product.name}</h3>
      {product.isNew && <span className={css.cardNew}>New</span>}
      {product.discount === 0 && <p className={css.cardPrice}>${product.price}</p>}
      {product.discount > 0 && (
        <>
          <span className={css.discount}>-{product.discount}%</span>
          <p className={`${css.cardPrice} ${css.discounted}`}>
            ${product.price}
            <span className={css.cardPriceDiscounted}>${newPrice}</span>
          </p>
        </>
      )}
      <button type="button" className={css.cardBtn} disabled={!product.inStock}>
        В корзину
      </button>
    </li>
  );
};
