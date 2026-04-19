import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function CartPage() {
  const { items, subtotal, removeItem, updateQuantity, openCheckout } = useCart();

  return (
    <section className="page-shell">
      <div className="page-hero narrow">
        <p className="eyebrow">Cart</p>
        <h1>Your demo cart.</h1>
        <p>Add items, adjust quantity, and open the fake checkout flow to complete the storefront.</p>
      </div>

      {items.length > 0 ? (
        <div className="cart-layout">
          <div className="cart-list">
            {items.map((item) => (
              <article key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} />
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
            ))}
          </div>

          <aside className="cart-summary">
            <p className="eyebrow">Order summary</p>
            <h2>${subtotal.toFixed(2)}</h2>
            <p>Free demo shipping included for this mock website experience.</p>
            <button className="button full-width" type="button" onClick={openCheckout}>
              Proceed to checkout
            </button>
          </aside>
        </div>
      ) : (
        <div className="empty-state">
          <h2>Your cart is empty.</h2>
          <p>Browse the shop and add a few products to see the demo checkout in action.</p>
          <Link className="button" to="/shop">
            Go to shop
          </Link>
        </div>
      )}
    </section>
  );
}
