document.addEventListener("DOMContentLoaded", async () => {
  const tbody = document.querySelector("table tbody");
  if (!tbody) return;
  const res = await apiRequest("api/bookings/list.php");
  if (!res.ok) return;
  const bookings = [...res.xml.querySelectorAll("booking")];

  const statusClassMap = {
    active: "active",
    pending: "pending",
    returned: "returned",
    cancelled: "cancelled",
  };

  tbody.innerHTML = bookings
    .map((b) => {
      const id = textOf(b, "id");
      const status = textOf(b, "status");
      const badgeClass = statusClassMap[status] || "pending";
      const paymentStatus = textOf(b, "payment_status");
      const canCancel = status === "active" || status === "pending";
      const canPay = paymentStatus === "unpaid" && status === "active";

      return `<tr data-booking-id="${id}" data-status="${status}"><td>${textOf(b, "booking_code")}</td><td class="td-vehicle">${textOf(b, "vehicle_name")}</td><td>${textOf(b, "start_date")}</td><td>${textOf(b, "end_date")}</td><td>${textOf(b, "days_count")}</td><td>-</td><td>₹${Number(textOf(b, "total_amount")).toLocaleString("en-IN")}</td><td><span class="badge badge-${badgeClass}">${status}</span></td><td class="actions-cell">${canPay ? `<a class='btn btn-primary btn-sm' href='payment.html?booking_id=${id}'>Pay</a>` : ""} ${canCancel ? `<button class='btn btn-outline btn-sm cancel-booking'>Cancel</button>` : ""}</td></tr>`;
    })
    .join("");

  tbody.querySelectorAll(".cancel-booking").forEach((btn) =>
    btn.addEventListener("click", async () => {
      const bookingId = btn.closest("tr").dataset.bookingId;
      const cancel = await apiRequest("api/bookings/cancel.php", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ booking_id: bookingId }).toString(),
      });
      if (!cancel.ok) return alert(cancel.message);
      window.location.reload();
    })
  );

  const total = bookings.length;
  const active = bookings.filter((b) => textOf(b, "status") === "active").length;
  const pending = bookings.filter((b) => textOf(b, "status") === "pending").length;
  const returned = bookings.filter((b) => textOf(b, "status") === "returned").length;
  const cancelled = bookings.filter((b) => textOf(b, "status") === "cancelled").length;

  const statCards = document.querySelectorAll(".stats-grid .stat-card");
  statCards.forEach((card) => {
    const label = card.querySelector(".stat-label")?.textContent?.trim().toLowerCase() || "";
    const valueEl = card.querySelector(".stat-value");
    if (!valueEl) return;
    if (label === "total") valueEl.textContent = String(total);
    if (label === "active") valueEl.textContent = String(active);
    if (label === "pending") valueEl.textContent = String(pending);
    if (label === "returned") valueEl.textContent = String(returned);
    if (label === "booking cancelled") valueEl.textContent = String(cancelled);
  });

  const filterButtons = document.querySelectorAll(".filter-bar .filter-btn");
  filterButtons.forEach((button) => {
    const key = button.dataset.filter || "all";
    if (key === "all") button.textContent = `All (${total})`;
    if (key === "active") button.textContent = `Active (${active})`;
    if (key === "pending") button.textContent = `Pending (${pending})`;
    if (key === "returned") button.textContent = `Returned (${returned})`;
    if (key === "cancelled") button.textContent = `Booking Cancelled (${cancelled})`;

    button.addEventListener("click", () => {
      filterButtons.forEach((x) => x.classList.remove("active"));
      button.classList.add("active");
      const selected = button.dataset.filter || "all";
      tbody.querySelectorAll("tr").forEach((row) => {
        const shouldShow = selected === "all" || row.dataset.status === selected;
        row.style.display = shouldShow ? "" : "none";
      });
    });
  });
});
