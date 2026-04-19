import { Link } from "react-router-dom";
import { siteContent } from "../data/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div>
        <p className="footer-brand">{siteContent.brand}</p>
        <p>{siteContent.mission}</p>
      </div>
      <div>
        <p className="footer-heading">Explore</p>
        <Link to="/shop">Shop gear</Link>
        <Link to="/about">About</Link>
        <Link to="/sell-your-gear">Sell your gear</Link>
      </div>
      <div>
        <p className="footer-heading">Contact</p>
        <a href={`tel:${siteContent.phone}`}>{siteContent.phone}</a>
        <a href={`mailto:${siteContent.email}`}>{siteContent.email}</a>
        <a href={`https://instagram.com/${siteContent.social.slice(1)}`}>{siteContent.social}</a>
      </div>
    </footer>
  );
}
