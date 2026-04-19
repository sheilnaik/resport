import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { siteContent } from "../data/site";

export default function Header() {
  const { itemCount } = useCart();

  return (
    <header className="site-header">
      <Link className="brand-lockup" to="/">
        <img src={siteContent.logo} alt="RESPORT logo" />
        <div>
          <p>{siteContent.brand}</p>
          <span>{siteContent.slogan}</span>
        </div>
      </Link>

      <nav className="main-nav" aria-label="Main navigation">
        {siteContent.navLinks.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="header-actions">
        <a className="header-social" href={`https://instagram.com/${siteContent.social.slice(1)}`}>
          {siteContent.social}
        </a>
        <Link className="cart-button" to="/cart">
          Cart
          <span>{itemCount}</span>
        </Link>
      </div>
    </header>
  );
}
