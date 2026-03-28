import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { FaBars, FaTimes, FaHeart, FaUserShield } from "react-icons/fa";

import AnimatedPremiumLogo from "../components/AnimatedPremiumLogo";
import SearchBar from "../components/SearchBar";
import CartDrawer from "./CartDrawer";
import CartButton from "../components/CartButton";

import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

function Navbar({ query, setQuery, setSearchResults }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const [cartBounce, setCartBounce] = useState(false);
  const [wishlistPulse, setWishlistPulse] = useState(false);

  const [prevCartCount, setPrevCartCount] = useState(0);
  const [prevWishlistCount, setPrevWishlistCount] = useState(0);

  const { cart, wishlist } = useCart();
  const { user, logout, loading } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  const isAdmin = user?.role === "admin";

  const hideSearch = ["/login", "/register"].includes(location.pathname);

  useEffect(() => {
    if (!user) return;

    const cartData =
      JSON.parse(localStorage.getItem(`cart_${user._id}`)) || [];
    const wishlistData =
      JSON.parse(localStorage.getItem(`wishlist_${user._id}`)) || [];

    setPrevCartCount(cartData.length);
    setPrevWishlistCount(wishlistData.length);
  }, [user]);

  useEffect(() => {
    if (!user) return;

    if (cart.length !== prevCartCount) {
      setCartBounce(true);
      const timer = setTimeout(() => setCartBounce(false), 300);
      setPrevCartCount(cart.length);
      return () => clearTimeout(timer);
    }
  }, [cart, prevCartCount, user]);

  useEffect(() => {
    if (!user) return;

    if (wishlist.length !== prevWishlistCount) {
      setWishlistPulse(true);
      const timer = setTimeout(() => setWishlistPulse(false), 300);
      setPrevWishlistCount(wishlist.length);
      return () => clearTimeout(timer);
    }
  }, [wishlist, prevWishlistCount, user]);

  const clearSearch = () => {
    setQuery("");
    setSearchResults([]);
  };

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    setDrawerOpen(false);
    navigate("/login");
  };

  const goToAdmin = () => {
    navigate("/admin/orders");
  };

  if (loading) {
    return (
      <nav className="fixed top-0 left-0 w-full h-16 bg-gray-900 z-50 flex items-center px-6">
        <span className="text-white text-sm opacity-70">Loading...</span>
      </nav>
    );
  }

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 flex items-center px-6 md:px-10 py-4 backdrop-blur-lg shadow-md transition-all ${
          isAdmin
            ? "bg-gradient-to-r from-gray-950 via-gray-900 to-black border-b border-yellow-500/20"
            : "bg-gray-900/80"
        }`}
      >
        {isAdmin && (
          <div className="absolute inset-0 pointer-events-none">
            <div className="w-full h-full bg-[linear-gradient(110deg,transparent,rgba(255,215,0,0.15),transparent)] bg-[length:200%_100%] animate-shimmer"></div>
          </div>
        )}

        <div className="flex items-center shrink-0">
          <Link to="/" onClick={clearSearch}>
            <AnimatedPremiumLogo />
          </Link>
        </div>

        <div className="hidden md:flex flex-1 justify-center px-4">
          <div
            className={`w-full max-w-sm lg:max-w-md xl:max-w-lg transform transition-all duration-300 ease-in-out ${
              hideSearch
                ? "opacity-0 scale-95 pointer-events-none"
                : "opacity-100 scale-100 pointer-events-auto"
            }`}
          >
            <SearchBar
              query={query}
              setQuery={setQuery}
              setSearchResults={setSearchResults}
            />
          </div>
        </div>

        <div className="hidden md:flex items-center gap-4 lg:gap-6 shrink-0">
          <Link
            to="/products"
            className="text-white opacity-70 hover:opacity-100 whitespace-nowrap"
          >
            Products
          </Link>

          {!isAdmin && (
            <>
              <Link
                to="/about"
                className="text-white opacity-70 hover:opacity-100 whitespace-nowrap"
              >
                About
              </Link>

              <Link
                to="/faq"
                onClick={clearSearch}
                className="text-white opacity-70 hover:opacity-100 whitespace-nowrap"
              >
                FAQ
              </Link>
            </>
          )}

          {user && (
            <Link
              to="/wishlist"
              className={`relative text-white text-lg ${
                wishlistPulse ? "animate-ping-slow" : ""
              }`}
            >
              <FaHeart className="hover:text-red-500" />
              {wishlist.length > 0 && (
                <span className="absolute -top-2 -right-3 bg-red-500 text-xs px-1.5 rounded-full">
                  {wishlist.length}
                </span>
              )}
            </Link>
          )}

          {user && (
            <CartButton
              cart={cart}
              cartBounce={cartBounce}
              setDrawerOpen={setDrawerOpen}
            />
          )}

          {user ? (
            <div className="flex items-center gap-3 max-w-[220px]">
              {isAdmin && (
                <button
                  onClick={goToAdmin}
                  className="text-yellow-400 flex items-center hover:text-yellow-300 shrink-0"
                >
                  <FaUserShield size={26} />
                </button>
              )}

              <span className="text-white text-sm lg:text-base font-semibold truncate max-w-[100px]">
                {user.name}
              </span>

              <button
                onClick={handleLogout}
                className="bg-gradient-to-r from-red-500 to-pink-500 px-3 lg:px-4 py-2 rounded-lg text-white whitespace-nowrap"
              >
                Logout
              </button>
            </div>
          ) : (
            <>
              <Link
                to="/login"
                className="bg-indigo-500 px-4 py-2 rounded-lg text-white whitespace-nowrap"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="bg-purple-600 px-4 py-2 rounded-lg text-white whitespace-nowrap"
              >
                Register
              </Link>
            </>
          )}
        </div>

        <div className="md:hidden ml-auto">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-white text-2xl"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="fixed top-0 left-0 w-full h-full bg-gray-900/95 flex flex-col items-center gap-6 pt-32 z-40 md:hidden">
          {!hideSearch && (
            <SearchBar
              query={query}
              setQuery={setQuery}
              setSearchResults={setSearchResults}
            />
          )}

          <Link to="/products" className="text-white text-xl">
            Products
          </Link>

          {!isAdmin && (
            <>
              <Link to="/about" className="text-white text-xl">
                About
              </Link>
              <Link to="/faq" className="text-white text-xl" onClick={clearSearch}>
                FAQ
              </Link>
            </>
          )}

          {user && (
            <>
              <Link to="/wishlist" className="text-white text-xl">
                Wishlist ({wishlist.length})
              </Link>

              <button
                onClick={() => setDrawerOpen(true)}
                className="text-white text-xl"
              >
                Cart ({cart.length})
              </button>

              {isAdmin && (
                <button
                  onClick={goToAdmin}
                  className="text-yellow-400 text-xl"
                >
                  Admin
                </button>
              )}
            </>
          )}

          {user ? (
            <>
              <span className="text-white text-xl">👋 {user.name}</span>

              <button
                onClick={handleLogout}
                className="bg-red-500 px-6 py-3 rounded-lg text-white"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="bg-indigo-500 px-6 py-3 rounded-lg text-white"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="bg-purple-600 px-6 py-3 rounded-lg text-white"
              >
                Register
              </Link>
            </>
          )}
        </div>
      )}

      <CartDrawer open={drawerOpen} setOpen={setDrawerOpen} />

      <div className="pt-28 md:pt-20"></div>
    </>
  );
}

export default Navbar;