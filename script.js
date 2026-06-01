// Demo user (for testing)
localStorage.setItem(
  "user",
  JSON.stringify({ email: "test@coursera.com", password: "123456" })
);

const loginForm = document.getElementById("loginForm");
const loginMsg = document.getElementById("loginMsg");

if (loginForm) {
  loginForm.addEventListener("submit", e => {
    e.preventDefault();

    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (
      email.value === savedUser.email &&
      password.value === savedUser.password
    ) {
      localStorage.setItem("loggedIn", "true");
      window.location.href = "dashboard.html";
    } else {
      loginMsg.style.color = "red";
      loginMsg.textContent = "Invalid email or password";
    }
  });
}

// Dashboard protection
if (location.pathname.includes("dashboard.html")) {
  if (!localStorage.getItem("loggedIn")) {
    window.location.href = "login.html";
  } else {
    document.getElementById("userEmail").textContent =
      JSON.parse(localStorage.getItem("user")).email;
  }
}

function logout() {
  localStorage.removeItem("loggedIn");
  window.location.href = "login.html";
}
