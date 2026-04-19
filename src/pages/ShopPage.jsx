import { useMemo, useState } from "react";
import ProductCard from "../components/ProductCard";
import { products, sports } from "../data/products";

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
          This mock catalog is designed to feel like a real storefront, with filters, direct
          product pages, and a demo cart experience.
        </p>
      </div>

      <div className="shop-toolbar">
        <label className="field">
          <span>Search products</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search cleats, bats, skates..."
          />
        </label>

        <label className="field">
          <span>Filter by sport</span>
          <select value={sportFilter} onChange={(event) => setSportFilter(event.target.value)}>
            {sports.map((sport) => (
              <option key={sport} value={sport}>
                {sport}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="results-bar">
        <p>{filteredProducts.length} items found</p>
        <span>{sportFilter === "All sports" ? "All sports" : sportFilter}</span>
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
          <p>Try another sport or a shorter keyword to explore more items in the demo catalog.</p>
        </div>
      )}
    </section>
  );
}
