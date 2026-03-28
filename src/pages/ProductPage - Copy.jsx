import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axios";

function ProductPage() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);

  const createSlug = (name) =>
    name.toLowerCase().replace(/\s+/g, "-");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await api.get("/products");

        const found = res.data.find(
          (p) => createSlug(p.name) === slug
        );

        setProduct(found);
      } catch (err) {
        console.error(err);
      }
    };

    fetchProduct();
  }, [slug]);

  if (!product) {
    return (
      <div className="text-white p-10 text-center">
        Product not found...
      </div>
    );
  }

  return (
    <div className="min-h-screen text-white p-10">

      <h1 className="text-3xl font-bold">{product.name}</h1>

      <img
        src={product.image}
        alt={product.name}
        className="w-60 mt-6"
      />

      <p className="mt-4 text-lg text-blue-400">
        Rs. {product.price}
      </p>

    </div>
  );
}

export default ProductPage;