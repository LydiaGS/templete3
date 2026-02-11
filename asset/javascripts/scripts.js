(() => {
  // Active link
  const file = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav a").forEach(a => {
    if (a.getAttribute("href") === file) a.classList.add("is-active");
  });

  // Footer year
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  // Cart count (démo localStorage)
  const cartCountEl = document.getElementById("cartCount");
  const cartKey = "demo_cart_count";

  const getCount = () => Number(localStorage.getItem(cartKey) || 0);
  const setCount = (n) => localStorage.setItem(cartKey, String(Math.max(0, n)));

  const renderCount = () => {
    if (cartCountEl) cartCountEl.textContent = String(getCount());
  };
  renderCount();

  // Boutons "Ajouter au panier" (démo)
  document.querySelectorAll("[data-add-to-cart]").forEach(btn => {
    btn.addEventListener("click", () => {
      setCount(getCount() + 1);
      renderCount();
      btn.textContent = "Ajouté ✓";
      setTimeout(() => (btn.textContent = "Ajouter au panier"), 900);
    });
  });

  // Boutons "Vider panier" (démo)
  document.querySelectorAll("[data-clear-cart]").forEach(btn => {
    btn.addEventListener("click", () => {
      setCount(0);
      renderCount();
    });
  });

  // Fake contact submit (démo)
  const form = document.getElementById("contactForm");
  const hint = document.getElementById("hint");
  if (form && hint) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      hint.textContent = "Message envoyé (démo).";
      form.reset();
      setTimeout(() => hint.textContent = "", 2500);
    });
  }
})();
