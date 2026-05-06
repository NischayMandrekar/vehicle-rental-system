document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const statusParam = (params.get("status") || "").toLowerCase();
  const vehicleParam = params.get("vehicle");

  const titleElement = document.querySelector(".vehicle-detail-layout h1");
  const breadcrumbCurrent = document.querySelector(".breadcrumb .current");
  const statusBadge = document.querySelector(".vehicle-detail-layout .badge");
  const statusAlert = document.querySelector(".vehicle-detail-layout .alert");
  const bookNowButton = document.querySelector('a[href="booking.html"]');

  if (vehicleParam) {
    if (titleElement) titleElement.textContent = vehicleParam;
    if (breadcrumbCurrent) breadcrumbCurrent.textContent = vehicleParam;
  }

  if (!bookNowButton) return;

  const isRented = statusParam === "rented";
  if (isRented) {
    bookNowButton.classList.remove("btn-primary");
    bookNowButton.classList.add("btn-outline", "btn-disabled");
    bookNowButton.textContent = "Not Available";
    bookNowButton.setAttribute("aria-disabled", "true");

    if (statusBadge) {
      statusBadge.classList.remove("badge-available");
      statusBadge.classList.add("badge-cancelled");
      statusBadge.textContent = "Rented";
    }

    if (statusAlert) {
      statusAlert.classList.remove("alert-success");
      statusAlert.classList.add("alert-warning");
      statusAlert.innerHTML = '<i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i> This vehicle is currently rented. You can view details but cannot book now.';
    }
    return;
  }

  bookNowButton.addEventListener("click", (event) => {
    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
    if (!isLoggedIn) {
      event.preventDefault();
      window.location.href = "login.html?next=booking.html";
    }
  });
});
