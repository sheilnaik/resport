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
        <p className="eyebrow">Demo checkout</p>
        <h2 id="checkout-title">This is a class project store.</h2>
        <p>
          {brand} is a demo website, so this checkout does not process a real purchase. It is
          included to show how the shop experience would work.
        </p>
        <div className="modal-actions">
          <button className="button ghost-button" type="button" onClick={onClose}>
            Keep browsing
          </button>
          <button className="button" type="button" onClick={onConfirm}>
            Finish demo checkout
          </button>
        </div>
      </div>
    </div>
  );
}
