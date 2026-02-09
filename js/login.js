const form = document.getElementById("loginForm");
const togglePassword = document.getElementById("togglePassword");
const registerToggle = document.getElementById("registerToggle");

let isRegistering = false;

registerToggle.addEventListener("click", (e) => {
  e.preventDefault();
  isRegistering = !isRegistering;

  document.querySelector("h1").textContent = isRegistering ? "Register" : "Login";
  document.querySelector("p").textContent = isRegistering
    ? "Create your account below"
    : "Enter your details to continue";

  document.querySelector("button[type='submit']").textContent = isRegistering
    ? "Register"
    : "Login";

  registerToggle.textContent = isRegistering
    ? "Already have an account? Login"
    : "Don’t have an account? Register";
});

togglePassword.addEventListener("click", () => {
  const passwordInput = document.getElementById("password");
  const type =
    passwordInput.getAttribute("type") === "password" ? "text" : "password";
  passwordInput.setAttribute("type", type);
  togglePassword.textContent = type === "password" ? "👁️" : "🙈";
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!username || !password) return alert("Please fill all fields");

  const users = JSON.parse(localStorage.getItem("users")) || [];

  if (isRegistering) {
    if (users.some((u) => u.username === username)) {
      alert("User already exists");
      return;
    }
    users.push({ username, password });
    localStorage.setItem("users", JSON.stringify(users));
    alert("Registration successful! You can now login.");
    isRegistering = false;
    document.querySelector("h1").textContent = "Login";
    document.querySelector("button[type='submit']").textContent = "Login";
  } else {
    const user = users.find(
      (u) => u.username === username && u.password === password
    );
    if (user) {
      localStorage.setItem("user", username);
      window.location.href = "index.html";
    } else {
      alert("Invalid username or password");
    }
  }
});

const name = document.getElementById("name").value.trim();
const email = document.getElementById("email").value.trim().toLowerCase();

if (name && email) {
  localStorage.setItem("currentUser", JSON.stringify({ name, email }));

  window.location.href = "index.html";
}