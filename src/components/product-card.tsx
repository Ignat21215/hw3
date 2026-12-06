import type {productsType } from "../data/data";

type ProductCardProps = {
  product: productsType;
};

export const ProductCard = ({ product }: ProductCardProps) => {
  const newPrice = product.price - (product.price / 100) * product.discount;
  return (
    <li className="card">
      <img src={product.image} alt={product.image} className="card-img" />
      <h3 className="card-name">{product.name}</h3>
      {product.isNew && <span className="card-new">New</span>}
      {product.discount === 0 && <p className="card-price">${product.price}</p>}
      {product.discount > 0 && (
        <>
          <span className="discount">-{product.discount}%</span>
          <p className="card-price discounted">
            ${product.price}
            <span className="card-price-discounted">${newPrice}</span>
          </p>
        </>
      )}
      <button type="button" className="card-btn" disabled={!product.inStock}>
        В корзину
      </button>
    </li>
  );
};
