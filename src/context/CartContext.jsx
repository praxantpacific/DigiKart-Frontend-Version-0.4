"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
} from "react";
import { premiumToast } from "../utils/premiumToast";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  // ================= STATE =================
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem("wishlist");
    return saved ? JSON.parse(saved) : [];
  });

  // ✅ GLOBAL CART DRAWER CONTROL
  const [isCartOpen, setIsCartOpen] = useState(false);

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  // ================= TOAST LOCK =================
  const toastLock = useRef(false);

  const showLimitToast = () => {
    if (toastLock.current) return;

    toastLock.current = true;

    premiumToast.warning("Limit Reached!: Max 10 items allowed.", {
      autoClose: 3000,
      position: "center",
    });

    setTimeout(() => {
      toastLock.current = false;
    }, 5000);
  };

  // ================= PERSIST =================
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  // ================= CART LOGIC =================
  const addToCart = (product, qty = 1) => {
    if (!product?._id) {
      console.error("Product must have _id");
      return;
    }

    const exists = cart.find((item) => item._id === product._id);

    if (exists) {
      let newQty = exists.quantity + qty;

      if (newQty > 10) {
        showLimitToast();
        newQty = 10;
      }

      if (newQty <= 0) {
        // remove if 0
        setCart((prev) => prev.filter((item) => item._id !== product._id));
        return;
      }

      setCart((prev) =>
        prev.map((item) =>
          item._id === product._id
            ? { ...item, quantity: newQty }
            : item
        )
      );
    } else {
      if (qty > 10) {
        showLimitToast();
        qty = 10;
      }

      if (qty <= 0) return;

      setCart((prev) => [...prev, { ...product, quantity: qty }]);
    }
  };

  const removeFromCart = (_id) => {
    setCart((prev) => prev.filter((item) => item._id !== _id));
  };

  // ================= WISHLIST =================
  const toggleWishlist = (product) => {
    const exists = wishlist.find((item) => item._id === product._id);

    if (exists) {
      setWishlist((prev) =>
        prev.filter((item) => item._id !== product._id)
      );
    } else {
      setWishlist((prev) => [...prev, product]);
    }
  };

  const isWishlisted = (_id) =>
    wishlist.some((item) => item._id === _id);

  return (
    <CartContext.Provider
      value={{
        cart,
        wishlist,
        addToCart,
        removeFromCart,
        toggleWishlist,
        isWishlisted,

        // ✅ GLOBAL DRAWER
        isCartOpen,
        openCart,
        closeCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);