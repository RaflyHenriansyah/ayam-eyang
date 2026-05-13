// Tandai nav-link yang aktif sesuai halaman saat ini
const currentPage = window.location.pathname.split("/").pop();
document.querySelectorAll(".nav-link").forEach(link => {
  if (link.getAttribute("href") === currentPage) {
    link.classList.add("active");
  }
});

// Tombol logout
document.getElementById("btn-logout")?.addEventListener("click", () => {
  sessionStorage.clear();
  window.location.href = "index.html";
});