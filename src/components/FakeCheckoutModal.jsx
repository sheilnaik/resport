export default function FakeCheckoutModal({ isOpen, onClose, onConfirm, brand }) {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <div
        className="modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="checkout-title"
        onClick={(event) => event.stopPropagation()}
      >
        <p className="eyebrow">Checkout</p>
        <h2 id="checkout-title">Order review</h2>
        <p>
          Thanks for shopping with {brand}. Online checkout will be available soon. For now, please
          contact the store to complete your order.
        </p>
        <div className="modal-actions">
          <button className="button ghost-button" type="button" onClick={onClose}>
            Keep browsing
          </button>
          <button className="button" type="button" onClick={onConfirm}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
