import { useEffect, useState } from "react";
import "./App.css";

import SearchBar from "./components/SearchBar";
import ProductList from "./components/ProductList";

function App() {
  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch products from API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);

        const response = await fetch(
          "https://fakestoreapi.com/products"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();

        setProducts(data);
      } catch (err) {
        setError("Failed to load products.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Filter products
  const filteredProducts = products.filter((product) =>
    product.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
  );

  return (
    <div className="app">

      <h1>Product Catalog</h1>

      <SearchBar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {loading && <p className="message">Loading...</p>}

      {!loading && error && (
        <p className="error-message">{error}</p>
      )}

      {!loading && !error && filteredProducts.length === 0 && (
        <p className="message">No products found.</p>
      )}

      {!loading && !error && filteredProducts.length > 0 && (
        <ProductList products={filteredProducts} />
      )}

    </div>
  );
}

export default App;
