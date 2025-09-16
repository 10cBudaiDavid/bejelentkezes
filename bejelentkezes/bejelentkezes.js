const loginTab = document.getElementById("loginTab");
const registerTab = document.getElementById("registerTab");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

loginTab.addEventListener("click", () => {
  loginTab.classList.add("active");
  registerTab.classList.remove("active");
  loginForm.classList.add("active");
  registerForm.classList.remove("active");
});

registerTab.addEventListener("click", () => {
  registerTab.classList.add("active");
  loginTab.classList.remove("active");
  registerForm.classList.add("active");
  loginForm.classList.remove("active");
});

function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function validateLogin() {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;
  const errorDiv = document.getElementById("loginError");

  errorDiv.textContent = "";

  if (!validateEmail(email)) {
    errorDiv.textContent = "Érvénytelen email cím!";
    return;
  }
  if (password.length < 4) {
    errorDiv.textContent = "A jelszó túl rövid!";
    return;
  }
  alert("Sikeres bejelentkezés!");
}

function validateRegister() {
  const email = document.getElementById("registerEmail").value;
  const pass1 = document.getElementById("registerPassword").value;
  const pass2 = document.getElementById("registerPassword2").value;
  const errorDiv = document.getElementById("registerError");

  errorDiv.textContent = "";

  if (!validateEmail(email)) {
    errorDiv.textContent = "Érvénytelen email cím!";
    return;
  }
  if (pass1.length < 4) {
    errorDiv.textContent = "A jelszó túl rövid!";
    return;
  }
  if (pass1 !== pass2) {
    errorDiv.textContent = "A két jelszó nem egyezik!";
    return;
  }
  alert("Sikeres regisztráció!");
}
