// Data akun (simulasi — nanti bisa diganti fetch ke backend)
const USERS = [
  { email: "admin@ayameyang.com", password: "eyang123" },
  { email: "user@ayameyang.com",  password: "user123"  }
];

const form    = document.getElementById("login-form");
const errMsg  = document.getElementById("error-msg");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const email    = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  const match = USERS.find(u => u.email === email && u.password === password);

  if (match) {
    sessionStorage.setItem("loggedIn", "true");
    sessionStorage.setItem("userEmail", email);
    window.location.href = "home.html";
  } else {
    errMsg.style.display = "block";
  }
});