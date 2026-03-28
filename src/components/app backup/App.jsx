import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Products from "./components/Products";
import About from "./components/About";
import VipSection from "./components/VipSection";
import Footer from "./components/Footer";
import SigninCard from "./components/SigninCard";
import SignupCard from "./components/SignupCard";
import ProductsCarousel from "./components/ProductsCarousel";
import ProductSearch from "./components/ProductSearch";
import FAQ from "./components/FAQ";


function Home({ searchResults }) {
  return (
    
    <>
     <ProductSearch searchResults={searchResults} />
      <Hero />
      <Stats />
      <Products />
      <About />
      <VipSection />
      <ProductsCarousel />
      
    </>
  );
}

function App() {
  const [searchResults, setSearchResults] = useState([]);

  return (
    <Router>
      <div className="text-white min-h-screen bg-[#060B2C]">
        {/* Navbar handles search */}
        <Navbar setSearchResults={setSearchResults} />

        <Routes>
          <Route path="/" element={<Home searchResults={searchResults} />} />
          <Route path="/register" element={<SignupCard />} />
          <Route path="/login" element={<SigninCard />} />
          <Route path="/products" element={<Products />} />
          <Route path="/about" element={<About />} />
          <Route path="/faq" element={<FAQ />} />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}

export default App;