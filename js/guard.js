// Cek apakah user sudah login
if (!sessionStorage.getItem("loggedIn")) {
  window.location.href = "index.html";
}