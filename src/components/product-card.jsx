export function ProductCard({ props }) {
  let newPrice = props.price - (props.price / 100) * props.discount;
  return (
    <li className="card">
      <img src={props.image} alt={props.image} className="card-img" />
      <h3 className="card-name">{props.name}</h3>
      {props.isNew && <span className="card-new">New</span>}
      {props.discount === 0 && <p className="card-price">${props.price}</p>}
      {props.discount > 0 && (
        <>
          <span className="discount">-{props.discount}%</span>
          <p className="card-price discounted">
            ${props.price}
            <span className="card-price-discounted">${newPrice}</span>
          </p>
        </>
      )}
      <button type="button" className="card-btn" disabled={!props.inStock}>
        В корзину
      </button>
    </li>
  );
}
