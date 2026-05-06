document.addEventListener("DOMContentLoaded", async () => {
  const vehicleId = Number(new URLSearchParams(window.location.search).get("vehicle_id"));
  const bookingButton = document.getElementById("confirmBookingBtn");
  const errorEl = document.getElementById("bookingError");
  const successEl = document.getElementById("bookingSuccess");
  if (!bookingButton) return;

  const auth = await apiRequest("api/auth/me.php");
  if (!auth.ok || textOf(auth.xml, "is_logged_in") !== "true") {
    window.location.href = "login.html?next=booking.html";
    return;
  }

  const user = auth.xml.querySelector("user");

  let dailyRate = 0;
  let securityDeposit = 0;

  const startDateEl = document.getElementById("startDate");
  const endDateEl = document.getElementById("endDate");
  const pickupEl = document.getElementById("pickupLocation");
  const dropEl = document.getElementById("dropLocation");
  const notesEl = document.getElementById("notes");

  const today = new Date().toISOString().split("T")[0];
  startDateEl.min = today;
  endDateEl.min = today;

  document.getElementById("custName").value = textOf(user, "full_name");
  document.getElementById("custPhone").value = textOf(user, "phone");
  document.getElementById("custEmail").value = textOf(user, "email");
  document.getElementById("licenseNo").value = textOf(user, "license_number");

  function showError(message) {
    if (successEl) successEl.textContent = "";
    if (errorEl) errorEl.textContent = message;
  }

  function showSuccess(message) {
    if (errorEl) errorEl.textContent = "";
    if (successEl) successEl.textContent = message;
  }

  function clearMessages() {
    if (errorEl) errorEl.textContent = "";
    if (successEl) successEl.textContent = "";
  }

  function lockBooking(message) {
    showError(message);
    bookingButton.classList.add("btn-disabled");
    bookingButton.classList.remove("btn-primary");
    bookingButton.classList.add("btn-outline");
    bookingButton.style.pointerEvents = "none";
  }

  const summaryValues = Array.from(document.querySelectorAll(".bill-row .value"));
  const totalEl = document.querySelector(".bill-total .value");

  if (!vehicleId) {
    lockBooking("Please select a vehicle from the catalog before booking.");
  } else {
    const details = await apiRequest(`api/vehicles/details.php?id=${vehicleId}`);
    if (!details.ok) {
      lockBooking(details.message || "Unable to load vehicle details.");
      return;
    }
    const vehicle = details.xml.querySelector("vehicle");
    const vehicleName = textOf(vehicle, "name");
    const vehicleCode = textOf(vehicle, "code");
    dailyRate = Number(textOf(vehicle, "daily_rate") || 0);
    securityDeposit = Number(textOf(vehicle, "security_deposit") || 0);
    document.getElementById("vehicleName").value = vehicleName;
    document.getElementById("vehicleId").value = `#${vehicleCode}`;
    if (summaryValues[0]) summaryValues[0].textContent = vehicleName;
    if (summaryValues[2]) summaryValues[2].textContent = `₹${dailyRate.toLocaleString("en-IN")}`;
    if (summaryValues[4]) summaryValues[4].textContent = `₹${securityDeposit.toLocaleString("en-IN")}`;
  }

  function recalcSummary() {
    const start = startDateEl.value;
    const end = endDateEl.value;
    if (!start || !end) {
      if (summaryValues[3]) summaryValues[3].textContent = "— days";
      if (totalEl) totalEl.textContent = "₹—";
      return;
    }
    const startDate = new Date(start);
    const endDate = new Date(end);
    const days = Math.floor((endDate - startDate) / 86400000) + 1;
    if (days <= 0) {
      if (summaryValues[3]) summaryValues[3].textContent = "— days";
      if (totalEl) totalEl.textContent = "₹—";
      return;
    }
    const total = days * dailyRate + securityDeposit;
    if (summaryValues[3]) summaryValues[3].textContent = `${days} day${days > 1 ? "s" : ""}`;
    if (totalEl) totalEl.textContent = `₹${total.toLocaleString("en-IN")}`;
  }

  startDateEl.addEventListener("change", () => {
    endDateEl.min = startDateEl.value || today;
    recalcSummary();
  });
  endDateEl.addEventListener("change", recalcSummary);

  bookingButton.addEventListener("click", async (e) => {
    e.preventDefault();
    clearMessages();
    if (!vehicleId) {
      showError("Please select a vehicle from the catalog first.");
      return;
    }

    if (!textOf(user, "phone") || !textOf(user, "license_number")) {
      showError("Please complete phone number and driving license in your profile before booking.");
      return;
    }
    if (!startDateEl.value || !endDateEl.value || !pickupEl.value || !dropEl.value) {
      showError("Please fill all required booking details.");
      return;
    }
    if (new Date(endDateEl.value) < new Date(startDateEl.value)) {
      showError("End date must be the same as or after start date.");
      return;
    }

    bookingButton.classList.add("btn-loading");
    bookingButton.style.pointerEvents = "none";
    bookingButton.textContent = "Creating Booking...";

    const payload = new URLSearchParams({
      vehicle_id: String(vehicleId),
      start_date: startDateEl.value,
      end_date: endDateEl.value,
      pickup_location: pickupEl.value,
      drop_location: dropEl.value,
      notes: notesEl.value,
    });

    const created = await apiRequest("api/bookings/create.php", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: payload.toString(),
    });

    bookingButton.classList.remove("btn-loading");
    bookingButton.style.pointerEvents = "";
    bookingButton.textContent = "Confirm Booking →";

    if (!created.ok) {
      showError(created.message || "Could not create booking.");
      return;
    }

    const bookingId =
      textOf(created.xml, "response > booking > id") ||
      textOf(created.xml, "booking > id") ||
      textOf(created.xml, "id");

    if (!bookingId || Number.isNaN(Number(bookingId))) {
      showError("Booking created, but booking reference was missing. Please open My Rentals and continue payment from there.");
      return;
    }

    showSuccess("Booking created successfully. Redirecting to payment...");
    window.location.href = `payment.html?booking_id=${encodeURIComponent(bookingId)}`;
  });
});
