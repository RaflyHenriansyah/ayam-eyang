// Filter kategori menu
document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", function () {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    this.classList.add("active");

    const kategori = this.dataset.kategori;
    document.querySelectorAll(".menu-card").forEach(card => {
      card.style.display =
        (kategori === "semua" || card.dataset.kategori === kategori) ? "block" : "none";
    });
  });
});