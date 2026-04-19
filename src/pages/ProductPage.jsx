import { Link, useParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/CartContext";
import { products } from "../data/products";

export default function ProductPage() {
  const { slug } = useParams();
  const { addItem } = useCart();
  const product = products.find((item) => item.slug === slug);

  if (!product) {
    return (
      <section className="page-shell">
        <div className="empty-state">
          <h1>That product could not be found.</h1>
          <Link className="button" to="/shop">
            Return to shop
          </Link>
        </div>
      </section>
    );
  }

  const relatedProducts = products
    .filter((item) => item.sport === product.sport && item.id !== product.id)
    .slice(0, 3);

  return (
    <section className="page-shell">
      <div className="product-detail">
        <div className="product-detail-image">
          <img src={product.detailImage ?? product.image} alt={product.name} />
        </div>
        <div className="product-detail-copy">
          <p className="eyebrow">{product.sport}</p>
          <h1>{product.name}</h1>
          <p className="price-line">${product.price}</p>
          <p className="condition-pill">{product.condition}</p>
          <p>
            {product.description} Each listing is clearly labeled so shoppers can choose gear that
            fits their budget and confidence level.
          </p>
          <ul className="detail-list">
            <li>Cleaned and checked by the RESPORT team</li>
            <li>Free shipping on qualifying orders</li>
            <li>Easy to add to cart and review before checkout</li>
          </ul>
          <div className="hero-actions">
            <button className="button" type="button" onClick={() => addItem(product)}>
              Add to Cart
            </button>
            <Link className="button ghost-button" to="/shop">
              Back to shop
            </Link>
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <div className="related-section">
          <div className="section-intro">
            <p className="eyebrow">More from {product.sport}</p>
            <h2>Keep browsing this sport.</h2>
          </div>
          <div className="product-grid">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
