// premiumToast.js
import { toast } from "react-toastify";

// Tracks active toasts per productId
const activeProductToasts = {};

/**
 * Premium Toast System
 * - productId: optional string to track product-specific toasts
 * - if productId is null, it acts as a global toast
 */
export const premiumToast = {
  success: (message, productId = null, options = {}) => {
    showToast("success", message, productId, options);
  },

  warning: (message, productId = null, options = {}) => {
    showToast("warning", message, productId, options);
  },

  error: (message, productId = null, options = {}) => {
    showToast("error", message, productId, options);
  },

  info: (message, productId = null, options = {}) => {
    showToast("info", message, productId, options);
  },
};

// Internal helper
function showToast(type, message, productId, options) {
  // If productId is defined and already has a toast → skip
  if (productId && activeProductToasts[productId]) return;

  const id = toast[type](message, {
    position: "bottom-center",
    autoClose: 4000,
    hideProgressBar: true,
    closeButton: false,
    pauseOnHover: false,
    draggable: false,

    className: "apple-toast",
    bodyClassName: "apple-toast-body",

    onClose: () => {
      if (productId) delete activeProductToasts[productId];
    },

    ...options,
  });

  if (productId) activeProductToasts[productId] = id;
}