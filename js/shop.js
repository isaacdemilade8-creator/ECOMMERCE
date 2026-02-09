document.addEventListener("DOMContentLoaded", () => {
  // Redirect if not logged in
  const user = localStorage.getItem("user");
  if (!user) {
    window.location.href = "login.html";
    return;
  }

  // Display user name
  document.getElementById("usernameDisplay").textContent = user;

  // Logout
  document.getElementById("logoutBtn").addEventListener("click", () => {
    localStorage.removeItem("user");
    window.location.href = "login.html";
  });

  // === YOUR EXISTING CART & PRODUCT CODE ===
  // (You can paste your working JS for products, cart, modal, etc.)
});