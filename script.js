const menuToggle = document.getElementById("menuToggle");
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");
const demoWindow = document.getElementById("demoWindow");
const navLinks = document.querySelectorAll(".nav-link");

function setMenuOpen(open) {
  menuToggle.classList.toggle("is-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  sidebar.classList.toggle("is-open", open);
  sidebar.setAttribute("aria-hidden", String(!open));
  overlay.classList.toggle("is-visible", open);
  overlay.setAttribute("aria-hidden", String(!open));
  demoWindow.classList.toggle("menu-open", open);
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  setMenuOpen(!isOpen);
});

overlay.addEventListener("click", () => setMenuOpen(false));

navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    document.querySelector(".nav-item.active")?.classList.remove("active");
    link.closest(".nav-item").classList.add("active");
    document.getElementById("pageTitle").innerHTML =
      `${link.dataset.page}<br>Canvas`;
    setMenuOpen(false);
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenuOpen(false);
});
