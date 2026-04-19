import { useMemo, useState } from "react";
import ProductCard from "../components/ProductCard";
import { products, sports, sportSymbols } from "../data/products";

export default function ShopPage() {
  const [query, setQuery] = useState("");
  const [sportFilter, setSportFilter] = useState("All sports");

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return products.filter((product) => {
      const matchesSport = sportFilter === "All sports" || product.sport === sportFilter;
      const matchesQuery =
        normalizedQuery.length === 0 ||
        [product.name, product.sport, product.condition, ...product.tags].some((value) =>
          value.toLowerCase().includes(normalizedQuery),
        );

      return matchesSport && matchesQuery;
    });
  }, [query, sportFilter]);

  return (
    <section className="page-shell">
      <div className="page-hero">
        <p className="eyebrow">Shop</p>
        <h1>Search gear by sport, price, and fit for the season.</h1>
        <p>
          Browse available gear by sport, compare options quickly, and move from product listings
          to full item details in a few clicks.
        </p>
      </div>

      <div className="shop-toolbar">
        <label className="field search-field">
          <span>Search products</span>
          <div className="search-input-wrap">
            <span className="search-icon" aria-hidden="true">
              ⌕
            </span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search cleats, bats, skates..."
            />
          </div>
        </label>

        <div className="field filter-field">
          <span>Filter by sport symbol</span>
          <div className="sport-filter-grid" role="group" aria-label="Filter by sport symbol">
            {sports.map((sport) => {
              const isActive = sportFilter === sport;

              return (
                <button
                  key={sport}
                  type="button"
                  className={isActive ? "sport-filter active" : "sport-filter"}
                  onClick={() => setSportFilter(sport)}
                  aria-pressed={isActive}
                >
                  <span className="sport-filter-symbol" aria-hidden="true">
                    {sportSymbols[sport]}
                  </span>
                  <span>{sport}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="results-bar">
        <p>{filteredProducts.length} items found</p>
        <span>
          {sportSymbols[sportFilter]} {sportFilter}
        </span>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="product-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h2>No gear matched that search.</h2>
          <p>Try another sport or a shorter keyword to explore more available items.</p>
        </div>
      )}
    </section>
  );
}
