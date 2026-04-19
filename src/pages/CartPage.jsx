import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { products } from "../data/products";

export default function CartPage() {
  const { items, subtotal, removeItem, updateQuantity, openCheckout } = useCart();

  return (
    <section className="page-shell">
      <div className="page-hero narrow">
        <p className="eyebrow">Cart</p>
        <h1>Your cart.</h1>
        <p>Review items, adjust quantity, and move forward when you are ready to check out.</p>
      </div>

      {items.length > 0 ? (
        <div className="cart-layout">
          <div className="cart-list">
            {items.map((item) => {
              const catalogProduct =
                products.find((product) => product.id === item.id) ??
                products.find((product) => product.slug === item.slug);
              const itemImage = catalogProduct?.detailImage ?? item.detailImage ?? item.image;

              return (
                <article key={item.id} className="cart-item">
                  <img src={itemImage} alt={item.name} />
                  <div>
                    <p className="product-sport">{item.sport}</p>
                    <h2>{item.name}</h2>
                    <p>{item.condition}</p>
                  </div>
                  <label className="field compact-field">
                    <span>Qty</span>
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(event) => updateQuantity(item.id, Number(event.target.value))}
                    />
                  </label>
                  <strong>${item.price * item.quantity}</strong>
                  <button
                    className="inline-button"
                    type="button"
                    onClick={() => removeItem(item.id)}
                  >
                    Remove
                  </button>
                </article>
              );
            })}
          </div>

          <aside className="cart-summary">
            <p className="eyebrow">Order summary</p>
            <h2>${subtotal.toFixed(2)}</h2>
            <p>Free shipping included with this order.</p>
            <button className="button full-width" type="button" onClick={openCheckout}>
              Proceed to checkout
            </button>
          </aside>
        </div>
      ) : (
        <div className="empty-state">
          <h2>Your cart is empty.</h2>
          <p>Browse the shop and add a few products to get started.</p>
          <Link className="button" to="/shop">
            Go to shop
          </Link>
        </div>
      )}
    </section>
  );
}
