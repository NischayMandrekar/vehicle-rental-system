document.addEventListener("DOMContentLoaded", async () => {
  const tbody = document.querySelector("table tbody");
  if (!tbody) return;

  const res = await apiRequest("api/bookings/list.php");
  if (!res.ok) return;
  const bookings = [...res.xml.querySelectorAll("booking")];

  const statusClass = (status) => {
    if (status === "active") return "active";
    if (status === "cancelled") return "cancelled";
    if (status === "pending") return "pending";
    return "returned";
  };

  tbody.innerHTML = bookings
    .map((b) => {
      const id = textOf(b, "id");
      const status = textOf(b, "status");
      const paymentStatus = textOf(b, "payment_status");
      const isPayable = status === "active" && paymentStatus === "unpaid";
      return `<tr>
        <td>${textOf(b, "booking_code")}</td>
        <td class="td-vehicle">${textOf(b, "vehicle_name")}</td>
        <td><span style="font-size:0.82rem;color:var(--text-muted);">${textOf(b, "vehicle_category").toUpperCase()}</span></td>
        <td>${textOf(b, "start_date")}</td>
        <td>${textOf(b, "end_date")}</td>
        <td>${textOf(b, "days_count")}</td>
        <td>₹${Number(textOf(b, "total_amount")).toLocaleString("en-IN")}</td>
        <td><span class='badge badge-${paymentStatus === "paid" ? "paid" : "unpaid"}'>${paymentStatus}</span></td>
        <td><span class='badge badge-${statusClass(status)}'>${status}</span></td>
        <td>${isPayable ? `<a class='btn btn-primary btn-sm' href='payment.html?booking_id=${id}'>Pay Now</a>` : `<a class='btn btn-outline btn-sm' href='my-rentals.html'>View</a>`}</td>
      </tr>`;
    })
    .join("");

  const totalRentals = bookings.length;
  const totalSpent = bookings.reduce((sum, b) => sum + Number(textOf(b, "total_amount") || 0), 0);
  const totalDays = bookings.reduce((sum, b) => sum + Number(textOf(b, "days_count") || 0), 0);

  const vehicleCounts = {};
  bookings.forEach((b) => {
    const name = textOf(b, "vehicle_name");
    vehicleCounts[name] = (vehicleCounts[name] || 0) + 1;
  });
  const favoriteVehicle =
    Object.keys(vehicleCounts).sort((a, b) => vehicleCounts[b] - vehicleCounts[a])[0] || "N/A";

  const statCards = document.querySelectorAll(".stats-grid .stat-card");
  statCards.forEach((card) => {
    const label = card.querySelector(".stat-label")?.textContent?.trim().toLowerCase() || "";
    const valueEl = card.querySelector(".stat-value");
    if (!valueEl) return;
    if (label === "total rentals") valueEl.textContent = String(totalRentals);
    if (label === "total spent") valueEl.textContent = `₹${Math.round(totalSpent).toLocaleString("en-IN")}`;
    if (label === "days rented") valueEl.textContent = String(totalDays);
    if (label === "fav. vehicle") valueEl.textContent = favoriteVehicle;
  });

  const info = document.querySelector("main .page-wrapper > div span, main .page-wrapper span");
  if (info && info.textContent.toLowerCase().includes("showing")) {
    info.textContent = `Showing ${totalRentals} rental records`;
  }
});
