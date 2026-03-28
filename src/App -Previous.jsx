import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import NotFound from "./pages/NotFound"; // adjust the path as needed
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
import Wishlist from "./pages/Wishlist";
import CartDrawer from "./components/CartDrawer";
import GlobalScroll from "./components/GlobalScroll";
import PaymentCheck from "./pages/PaymentCheck";
import AdminOrders from "./Admin/AdminOrders";

import { AuthProvider, useAuth } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

// Redirect logged-in users from login/register
const PublicRoute = ({ children }) => {
  const { user } = useAuth();
  return !user ? children : <Navigate to="/" replace />;
};

// Home component with global search support
function Home({ searchResults, clearSearch }) {
  if (searchResults && searchResults.length > 0) {
    return <ProductSearch searchResults={searchResults} clearSearch={clearSearch} />;
  }

  return (
    <>
      <Hero />
      <Stats />
      <Products />
      <About />
      <VipSection />
      <ProductsCarousel />
    </>
  );
}

function AppContent() {
  const [searchResults, setSearchResults] = useState([]);
  const [query, setQuery] = useState("");

  const location = useLocation();

  const clearSearch = () => {
    setQuery("");
    setSearchResults([]);
  };

  useEffect(() => {
    setSearchResults([]);
    setQuery("");
  }, [location.pathname]);

  return (
    <div className="text-white min-h-screen bg-[#060B2C] custom-scrollbar-app">
      <GlobalScroll />

      <Navbar
        query={query}
        setQuery={setQuery}
        setSearchResults={setSearchResults}
      />

      <CartDrawer />

      <Routes>
        {/* Public Routes */}
        <Route
          path="/"
          element={<Home searchResults={searchResults} clearSearch={clearSearch} />}
        />

        <Route
          path="/register"
          element={<PublicRoute><SignupCard /></PublicRoute>}
        />

        <Route
          path="/login"
          element={<PublicRoute><SigninCard /></PublicRoute>}
        />

        <Route
          path="/products"
          element={
            searchResults.length > 0
              ? <ProductSearch searchResults={searchResults} clearSearch={clearSearch} />
              : <Products />
          }
        />

        <Route
          path="/about"
          element={
            searchResults.length > 0
              ? <ProductSearch searchResults={searchResults} clearSearch={clearSearch} />
              : <About />
          }
        />

        <Route path="/faq" 
         element={
            searchResults.length > 0
              ? <ProductSearch searchResults={searchResults} clearSearch={clearSearch} />
              : <FAQ />
          }
        />

        <Route
          path="/wishlist"
          element={
            searchResults.length > 0
              ? <ProductSearch searchResults={searchResults} clearSearch={clearSearch} />
              : <Wishlist />
          }
        />

        <Route element={<ProtectedRoute />}>
          <Route path="/payment" element={<PaymentCheck />} />
        </Route>

        <Route element={<ProtectedRoute admin />}>
          <Route path="/admin/orders" element={<AdminOrders />} />
        </Route>

       {/* 404 Page - Catch All */}
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </div>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <ToastContainer
          position="bottom-center"
          autoClose={4000}
          hideProgressBar
          newestOnTop
          closeOnClick
          pauseOnHover={false}
          draggable={false}
          toastClassName="apple-toast"
          bodyClassName="apple-toast-body"
        />

        <AppContent />
      </AuthProvider>
    </Router>
  );
}

export default App;