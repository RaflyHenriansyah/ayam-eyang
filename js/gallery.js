// Lightbox sederhana untuk galeri
const overlay = document.getElementById("lightbox");
const lightImg = document.getElementById("lightbox-img");

document.querySelectorAll(".gallery-item img").forEach(img => {
  img.addEventListener("click", () => {
    lightImg.src = img.src;
    overlay.style.display = "flex";
  });
});

overlay?.addEventListener("click", () => {
  overlay.style.display = "none";
});