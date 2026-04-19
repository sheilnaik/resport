import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <section className="page-shell">
      <div className="empty-state">
        <h1>Page not found.</h1>
        <p>The page you tried to open does not exist on the RESPORT site.</p>
        <Link className="button" to="/">
          Back home
        </Link>
      </div>
    </section>
  );
}
