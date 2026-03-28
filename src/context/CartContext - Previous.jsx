import React, { createContext, useContext, useState, useEffect, useRef } from "react";
import { premiumToast } from "../utils/premiumToast";

const CartContext = createContext();

export const CartProvider = ({ children }) => {

  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem("wishlist");
    return saved ? JSON.parse(saved) : [];
  });

  // Toast throttle (5 seconds)
  const toastLock = useRef(false);

  const showLimitToast = () => {
    if (toastLock.current) return;

    toastLock.current = true;

    premiumToast.warning(
      "Limit Reached!: 10 items per category.",
      {
        autoClose: 3000,
        position: "center",
      }
    );

    setTimeout(() => {
      toastLock.current = false;
    }, 5000);
  };

  // Persist cart and wishlist
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  // Add to cart / adjust quantity
  const addToCart = (product, qty = 1) => {

    const exists = cart.find((item) => item._id === product._id);

    if (exists) {

      const adjustment =
        product.quantity !== undefined ? product.quantity : qty;

      let newQty = exists.quantity + adjustment;

      // limit max
      if (newQty > 10) {
        showLimitToast();
        newQty = 10;
      }

      // prevent negative
      if (newQty < 0) newQty = 0;

      setCart((prevCart) =>
        prevCart.map((item) =>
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

      if (qty > 0) {
        setCart((prevCart) => [...prevCart, { ...product, quantity: qty }]);
      }
    }
  };

  const removeFromCart = (_id) => {
    setCart(cart.filter((item) => item._id !== _id));
  };

  // Wishlist toggle
  const toggleWishlist = (product) => {
    const exists = wishlist.find((item) => item._id === product._id);

    if (exists) {
      setWishlist(wishlist.filter((item) => item._id !== product._id));
    } else {
      setWishlist([...wishlist, product]);
    }
  };

  const isWishlisted = (_id) => wishlist.some((item) => item._id === _id);

  return (
    <CartContext.Provider
      value={{
        cart,
        wishlist,
        addToCart,
        removeFromCart,
        toggleWishlist,
        isWishlisted,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);