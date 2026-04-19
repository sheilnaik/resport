import { Outlet } from "react-router-dom";
import { siteContent } from "../data/site";
import { useCart } from "../context/CartContext";
import FakeCheckoutModal from "./FakeCheckoutModal";
import Footer from "./Footer";
import Header from "./Header";

export default function Layout() {
  const { isCheckoutOpen, closeCheckout, clearCart } = useCart();

  return (
    <div className="site-shell">
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <FakeCheckoutModal
        isOpen={isCheckoutOpen}
        onClose={closeCheckout}
        onConfirm={() => {
          closeCheckout();
          clearCart();
        }}
        brand={siteContent.brand}
      />
    </div>
  );
}
