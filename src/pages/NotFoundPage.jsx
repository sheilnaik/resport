import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <section className="page-shell">
      <div className="empty-state">
        <h1>Page not found.</h1>
        <p>The page you tried to open is not part of the RESPORT demo site.</p>
        <Link className="button" to="/">
          Back home
        </Link>
      </div>
    </section>
  );
}
