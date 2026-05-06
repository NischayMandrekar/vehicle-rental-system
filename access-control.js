document.addEventListener("DOMContentLoaded", () => {
  const currentPage = window.location.pathname.split("/").pop().toLowerCase() || "index.html";
  const publicPages = new Set(["index.html", "vehicle-details.html", "login.html", "signup.html"]);
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

  if (!publicPages.has(currentPage) && !isLoggedIn) {
    const next = encodeURIComponent(currentPage);
    window.location.replace(`login.html?next=${next}`);
    return;
  }

  updateAuthNav(isLoggedIn, currentPage);

  const logoutLinks = document.querySelectorAll(".nav-logout");
  logoutLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      localStorage.removeItem("isLoggedIn");
      localStorage.removeItem("currentUser");
      window.location.href = "login.html";
    });
  });
});

function updateAuthNav(isLoggedIn, currentPage) {
  const navList = document.querySelector(".nav-links");
  if (!navList) return;

  const listItems = Array.from(navList.querySelectorAll("li"));
  listItems.forEach((li) => {
    const link = li.querySelector("a");
    if (!link) return;
    const href = (link.getAttribute("href") || "").toLowerCase();

    if (isLoggedIn && (href === "login.html" || href === "signup.html")) {
      li.remove();
    }
    if (!isLoggedIn && (href === "profile.html" || link.classList.contains("nav-logout"))) {
      li.remove();
    }
  });

  if (isLoggedIn) {
    if (!navList.querySelector('a[href="profile.html"]')) {
      const profileLi = document.createElement("li");
      const profileA = document.createElement("a");
      profileA.href = "profile.html";
      profileA.textContent = "My Account";
      if (currentPage === "profile.html") profileA.classList.add("active");
      profileLi.appendChild(profileA);
      navList.appendChild(profileLi);
    }

    if (!navList.querySelector(".nav-logout")) {
      const logoutLi = document.createElement("li");
      const logoutA = document.createElement("a");
      logoutA.href = "#";
      logoutA.className = "nav-logout";
      logoutA.textContent = "Logout";
      logoutLi.appendChild(logoutA);
      navList.appendChild(logoutLi);
    }
  } else {
    if (!navList.querySelector('a[href="login.html"]')) {
      const loginLi = document.createElement("li");
      const loginA = document.createElement("a");
      loginA.href = "login.html";
      loginA.textContent = "Login";
      if (currentPage === "login.html") loginA.classList.add("active");
      loginLi.appendChild(loginA);
      navList.appendChild(loginLi);
    }

    if (!navList.querySelector('a[href="signup.html"]')) {
      const signupLi = document.createElement("li");
      const signupA = document.createElement("a");
      signupA.href = "signup.html";
      signupA.textContent = "Sign Up";
      if (currentPage === "signup.html") signupA.classList.add("active");
      signupLi.appendChild(signupA);
      navList.appendChild(signupLi);
    }
  }
}
