const shopNowBtn = document.getElementById("shopNowBtn");
const modal = document.getElementById("loginModal");
const closeBtn = document.querySelector(".close");
const goToLogin = document.getElementById("goToLogin");

shopNowBtn.addEventListener("click", (e) => {
  e.preventDefault();
  modal.style.display = "flex";
});

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

goToLogin.addEventListener("click", () => {
  window.location.href = "login.html";
});

window.addEventListener("click", (e) => {
  if (e.target === modal) modal.style.display = "none";
});

document.querySelectorAll(".fade-in, .slide-up").forEach((el) => {
  el.style.opacity = 0;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          el.style.transition = "opacity 1s ease, transform 1s ease";
          el.style.opacity = 1;
          el.style.transform = "translateY(0)";
        }
      });
    },
    { threshold: 0.2 }
  );
  observer.observe(el);
});
