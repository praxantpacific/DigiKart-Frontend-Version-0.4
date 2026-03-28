"use client";

import React from "react";
import { useParams } from "react-router-dom";
import Netflix from "./Netflix";
import Spotify from "./Spotify";

function ProductPage() {
  const { slug } = useParams();

  // 🔥 Map slug → component
  switch (slug) {
    case "netflix":
      return <Netflix />;

    case "spotify":
      return <Spotify />;

    default:
      return (
        <div className="text-white text-center mt-20">
          <h1 className="text-2xl">Product Not Found</h1>
        </div>
      );
  }
}

export default ProductPage;