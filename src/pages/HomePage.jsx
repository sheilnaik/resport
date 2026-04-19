import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";
import { siteContent } from "../data/site";

export default function HomePage() {
  const featuredProducts = products.filter((product) => product.featured);

  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow">Affordable. Cleaned. Ready to play.</p>
          <img className="hero-logo" src={siteContent.logo} alt="RESPORT logo" />
          <h1 className="hero-title">{siteContent.brand}</h1>
          <p className="hero-tagline">{siteContent.slogan}</p>
          <p className="hero-body">{siteContent.mission}</p>
          <div className="hero-actions">
            <Link className="button" to="/shop">
              Shop gear
            </Link>
            <Link className="button ghost-button" to="/sell-your-gear">
              Sell your gear
            </Link>
          </div>
        </div>

        <div className="hero-panel">
          <div className="hero-panel-grid">
            {siteContent.heroStats.map((stat) => (
              <div key={stat.label}>
                <p>{stat.value}</p>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
          <div className="hero-panel-note">
            <p>Why families come back</p>
            <strong>High-quality sports products for less money.</strong>
          </div>
        </div>
      </section>

      <section className="content-section values-section">
        <div className="section-intro">
          <p className="eyebrow">Why RESPORT works</p>
          <h2>Sports gear that feels easier to afford and easier to trust.</h2>
        </div>
        <div className="value-list">
          {siteContent.sellingPoints.map((point) => (
            <article key={point.title}>
              <h3>{point.title}</h3>
              <p>{point.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section process-section">
        <div className="section-intro">
          <p className="eyebrow">How it works</p>
          <h2>Collect, refresh, replay.</h2>
        </div>
        <div className="process-steps">
          {siteContent.steps.map((step, index) => (
            <article key={step.title}>
              <span>0{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section featured-section">
        <div className="section-intro split-intro">
          <div>
            <p className="eyebrow">Featured picks</p>
            <h2>Built to feel like a real shop from the first click.</h2>
          </div>
          <p>{siteContent.featuredCopy}</p>
        </div>
        <div className="product-grid">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="content-section cta-section">
        <p className="eyebrow">Ready to get started?</p>
        <h2>The smart way to play great.</h2>
        <div className="cta-actions">
          <Link className="button" to="/shop">
            Browse the shop
          </Link>
          <Link className="button secondary-button" to="/contact">
            Contact RESPORT
          </Link>
        </div>
      </section>
    </div>
  );
}
