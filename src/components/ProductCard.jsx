import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addItem } = useCart();

  return (
    <article className="product-card">
      <Link to={`/product/${product.slug}`} className="product-image-wrap">
        <img src={product.detailImage ?? product.image} alt={product.name} />
      </Link>
      <div className="product-copy">
        <p className="product-sport">{product.sport}</p>
        <div className="product-row">
          <h3>
            <Link to={`/product/${product.slug}`}>{product.name}</Link>
          </h3>
          <strong>${product.price}</strong>
        </div>
        <p className="product-condition">{product.condition}</p>
      </div>
      <button
        className="button secondary-button full-width"
        type="button"
        onClick={() => addItem(product)}
      >
        Add to Cart
      </button>
    </article>
  );
}
