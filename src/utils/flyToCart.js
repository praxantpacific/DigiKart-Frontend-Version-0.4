let animationQueue = Promise.resolve();

export function flyToCart(productImg) {
  animationQueue = animationQueue.then(() => {
    return new Promise((resolve) => {
      const cartButton = document.getElementById("cart-icon");
      const badgeEl = document.getElementById("cart-badge");

      if (!productImg || !cartButton) {
        resolve();
        return;
      }

      const imgRect = productImg.getBoundingClientRect();
      const cartRect = cartButton.getBoundingClientRect();

      // 🎯 Center of cart
      const cartX = cartRect.left + cartRect.width / 2;
      const cartY = cartRect.top + cartRect.height / 2;

      // =========================
      // Clone product image
      // =========================
      const clone = productImg.cloneNode(true);

      clone.style.position = "fixed";
      clone.style.left = imgRect.left + "px";
      clone.style.top = imgRect.top + "px";
      clone.style.width = imgRect.width + "px";
      clone.style.height = imgRect.height + "px";
      clone.style.transition = "all 0.8s cubic-bezier(.65,-0.2,.25,1.2)";
      clone.style.zIndex = "9999";
      clone.style.pointerEvents = "none";
      clone.style.borderRadius = "12px";

      document.body.appendChild(clone);

      requestAnimationFrame(() => {
        clone.style.left = cartX + "px";
        clone.style.top = cartY + "px";
        clone.style.width = "20px";
        clone.style.height = "20px";
        clone.style.opacity = "0.5";
        clone.style.transform = "translate(-50%, -50%) scale(0.2)";
      });

      setTimeout(() => {
        clone.remove();

        // =========================
        // Trigger Effects AFTER animation
        // =========================
        cartImpact(cartButton, badgeEl);

        resolve();
      }, 800);
    });
  });
}

// =========================
// Effects Section
// =========================
function cartImpact(cartButton, badgeEl) {
  // 1. Cart pop effect
  cartButton.classList.add("scale-125");
  cartButton.style.transition = "transform 0.2s";

  setTimeout(() => {
    cartButton.classList.remove("scale-125");
    cartButton.style.transition = "";
  }, 200);

  // 2. Badge pulse
  if (badgeEl) {
    badgeEl.classList.add("animate-ping");
    badgeEl.style.background =
      "linear-gradient(45deg,#f43f5e,#fbbf24,#3b82f6)";

    setTimeout(() => {
      badgeEl.classList.remove("animate-ping");
      badgeEl.style.background = "";
    }, 400);
  }

  // 3. Particle burst
  createParticles(cartButton);
}

function createParticles(cartButton) {
  const rect = cartButton.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;

  const colors = ["#f43f5e", "#fbbf24", "#3b82f6", "#10b981", "#8b5cf6"];

  for (let i = 0; i < 12; i++) {
    const particle = document.createElement("div");

    particle.style.position = "fixed";
    particle.style.left = x + "px";
    particle.style.top = y + "px";
    particle.style.width = "6px";
    particle.style.height = "6px";
    particle.style.borderRadius = "50%";
    particle.style.background =
      colors[Math.floor(Math.random() * colors.length)];
    particle.style.pointerEvents = "none";
    particle.style.zIndex = "9999";
    particle.style.opacity = "1";
    particle.style.transition = "all 0.6s ease-out";

    document.body.appendChild(particle);

    const angle = Math.random() * 2 * Math.PI;
    const distance = 40 + Math.random() * 30;

    const dx = Math.cos(angle) * distance;
    const dy = Math.sin(angle) * distance;

    requestAnimationFrame(() => {
      particle.style.transform = `translate(${dx}px, ${dy}px) scale(0.5)`;
      particle.style.opacity = "0";
    });

    setTimeout(() => particle.remove(), 600);
  }
}