document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");
  const signupForm = document.getElementById("signupForm");

  if (loginForm) {
    loginForm.addEventListener("submit", (event) => {
      event.preventDefault();
      clearErrors(["loginEmailError", "loginPasswordError"]);
      setSuccess("loginSuccess", "");
      const loginButton = loginForm.querySelector('button[type="submit"]');

      const email = document.getElementById("loginEmail").value.trim();
      const password = document.getElementById("loginPassword").value.trim();
      let isValid = true;

      if (!email || !email.includes("@")) {
        showError("loginEmailError", "Enter a valid email.");
        isValid = false;
      }

      if (password.length < 6) {
        showError("loginPasswordError", "Password must be at least 6 characters.");
        isValid = false;
      }

      if (isValid) {
        if (loginButton) {
          loginButton.disabled = true;
          loginButton.classList.add("btn-loading");
          loginButton.dataset.originalText = loginButton.textContent;
          loginButton.textContent = "Logging in...";
        }

        setTimeout(() => {
          localStorage.setItem("isLoggedIn", "true");
          localStorage.setItem("currentUser", JSON.stringify({ email }));
          setSuccess("loginSuccess", "Login successful demo. Ready to connect with PHP backend.");
          if (loginButton) {
            loginButton.disabled = false;
            loginButton.classList.remove("btn-loading");
            loginButton.textContent = loginButton.dataset.originalText || "Login";
          }

          const params = new URLSearchParams(window.location.search);
          const next = params.get("next");
          window.location.href = next || "index.html";
        }, 1400);
      }
    });
  }

  if (signupForm) {
    signupForm.addEventListener("submit", (event) => {
      event.preventDefault();
      clearErrors([
        "signupNameError",
        "signupEmailError",
        "signupPasswordError",
        "signupConfirmPasswordError"
      ]);
      setSuccess("signupSuccess", "");

      const name = document.getElementById("signupName").value.trim();
      const email = document.getElementById("signupEmail").value.trim();
      const password = document.getElementById("signupPassword").value.trim();
      const confirmPassword = document.getElementById("signupConfirmPassword").value.trim();
      let isValid = true;

      if (name.length < 3) {
        showError("signupNameError", "Name must be at least 3 characters.");
        isValid = false;
      }

      if (!email || !email.includes("@")) {
        showError("signupEmailError", "Enter a valid email.");
        isValid = false;
      }

      if (password.length < 6) {
        showError("signupPasswordError", "Password must be at least 6 characters.");
        isValid = false;
      }

      if (confirmPassword !== password) {
        showError("signupConfirmPasswordError", "Passwords do not match.");
        isValid = false;
      }

      if (isValid) {
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("currentUser", JSON.stringify({ name, email }));
        setSuccess("signupSuccess", "Signup successful. Redirecting...");
        setTimeout(() => {
          window.location.href = "index.html";
        }, 1000);
      }
    });
  }
});

function showError(id, message) {
  const element = document.getElementById(id);
  if (element) element.textContent = message;
}

function setSuccess(id, message) {
  const element = document.getElementById(id);
  if (element) element.textContent = message;
}

function clearErrors(errorIds) {
  errorIds.forEach((id) => {
    const element = document.getElementById(id);
    if (element) element.textContent = "";
  });
}
