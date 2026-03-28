import React, { useState, useEffect } from "react";
import SearchBar from "../components/SearchBar";
import ProductCard from "../components/ProductCard";

function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [searchResults, setSearchResults] = useState([]);

  // Fetch all products initially
  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div>
      <SearchBar setSearchResults={setSearchResults} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
        {(searchResults.length > 0 ? searchResults : products).map(product => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default ProductsPage;