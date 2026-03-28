import { FaShoppingCart } from "react-icons/fa";

function CartButton({ cart, cartBounce, setDrawerOpen }) {
  return (
    <div className="relative">
      
      {/* Cart Icon */}
      <button
        id="cart-icon"
        onClick={() => setDrawerOpen(true)}
        className={`text-white text-xl transition-transform 
          ${cartBounce ? "scale-125" : ""} 
          ${cart.length > 0 ? "animate-levitate-pulse" : ""}`} // magical animation
      >
        <FaShoppingCart />
      </button>

      {/* Cart Badge */}
      {cart.length > 0 && (
        <span
          id="cart-badge"
          className="absolute -top-2 -right-2 text-xs bg-red-500 text-white px-1.5 rounded-full"
        >
          {cart.length}
        </span>
      )}
    </div>
  );
}

export default CartButton;