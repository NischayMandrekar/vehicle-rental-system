document.addEventListener('DOMContentLoaded', async () => {
  const bookingId = Number(new URLSearchParams(window.location.search).get('booking_id'));
  if (!bookingId) {
    alert("Please open payment from a valid booking.");
    window.location.href = "my-rentals.html";
    return;
  }
  const details = await apiRequest(`api/bookings/one.php?booking_id=${bookingId}`);
  if (!details.ok) {
    alert(details.message || "Unable to load booking details.");
    window.location.href = "my-rentals.html";
    return;
  }
  const booking = details.xml.querySelector('booking');
  const bookingCode = textOf(booking, "booking_code");
  const vehicleName = textOf(booking, "vehicle_name");
  const startDate = textOf(booking, "start_date");
  const endDate = textOf(booking, "end_date");
  const days = Number(textOf(booking, "days_count") || 0);
  const dailyRate = Number(textOf(booking, "daily_rate") || 0);
  const subtotal = Number(textOf(booking, "subtotal_amount") || 0);
  const deposit = Number(textOf(booking, "deposit_amount") || 0);
  const totalAmount = Number(textOf(booking, "total_amount") || 0);
  const fullName = textOf(booking, "full_name");
  const pickup = textOf(booking, "pickup_location");
  const status = textOf(booking, "status");
  const paymentStatus = textOf(booking, "payment_status");

  document.querySelector(".breadcrumb .current").textContent = `Payment — ${bookingCode}`;
  document.querySelector('.bill-header p').textContent = `Booking ID: ${bookingCode}`;
  document.querySelector('.bill-total .value').textContent = `₹${totalAmount.toLocaleString("en-IN")}`;

  const billRows = document.querySelectorAll(".bill-body .bill-row");
  if (billRows[0]) billRows[0].querySelector(".value").textContent = vehicleName;
  if (billRows[1]) billRows[1].querySelector(".value").textContent = startDate;
  if (billRows[2]) billRows[2].querySelector(".value").textContent = endDate;
  if (billRows[3]) billRows[3].querySelector(".value").textContent = `${days} day${days === 1 ? "" : "s"}`;
  if (billRows[4]) billRows[4].querySelector(".value").textContent = `₹${dailyRate.toLocaleString("en-IN")}`;
  if (billRows[5]) billRows[5].querySelector(".value").textContent = `₹${subtotal.toLocaleString("en-IN")}`;
  if (billRows[6]) billRows[6].querySelector(".value").textContent = `₹${deposit.toLocaleString("en-IN")}`;
  if (billRows[7]) billRows[7].querySelector(".value").textContent = "₹0";

  const bookingInfoRows = document.querySelectorAll(".card .card-body div > div");
  if (bookingInfoRows[0]) bookingInfoRows[0].querySelector("strong").textContent = fullName;
  if (bookingInfoRows[1]) bookingInfoRows[1].querySelector("strong").textContent = pickup;
  if (bookingInfoRows[2]) {
    const s = bookingInfoRows[2].querySelector(".badge");
    if (s) {
      s.textContent = status;
      s.className = `badge badge-${status === "active" ? "active" : status === "cancelled" ? "cancelled" : "pending"}`;
    }
  }
  if (bookingInfoRows[3]) {
    const p = bookingInfoRows[3].querySelector(".badge");
    if (p) {
      p.textContent = paymentStatus;
      p.className = `badge badge-${paymentStatus === "paid" ? "paid" : "unpaid"}`;
    }
  }

  const payBtn = document.querySelector('.btn-primary.btn-lg.btn-block');
  payBtn.textContent = `Pay ₹${totalAmount.toLocaleString("en-IN")} Now`;
  if (textOf(booking, 'payment_status') === 'paid') {
    payBtn.textContent = "Payment Completed";
    payBtn.disabled = true;
    payBtn.classList.add("btn-disabled");
    return;
  }
  payBtn.addEventListener('click', async () => {
    const pay = await apiRequest('api/payments/pay.php', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ booking_id: String(bookingId), method: 'upi' }).toString() });
    alert(pay.message);
    if (pay.ok) window.location.href = 'my-rentals.html';
  });

  const cancelBtn = document.querySelector(".btn-outline.btn-lg.btn-block.mt-2");
  if (cancelBtn) {
    cancelBtn.removeAttribute("onclick");
    cancelBtn.addEventListener("click", async () => {
      if (!window.confirm("Are you sure you want to cancel this booking?")) return;
      const cancel = await apiRequest("api/bookings/cancel.php", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ booking_id: String(bookingId) }).toString(),
      });
      alert(cancel.message);
      if (cancel.ok) window.location.href = "my-rentals.html";
    });
  }
});
