document.addEventListener('DOMContentLoaded', async () => {
  const id = Number(new URLSearchParams(window.location.search).get('id'));
  if (!id) return;
  const res = await apiRequest(`api/vehicles/details.php?id=${id}`);
  if (!res.ok) return;
  const vehicle = res.xml.querySelector('vehicle');
  const name = textOf(vehicle, 'name');
  const available = textOf(vehicle, 'is_available') === '1';
  const dailyRate = Number(textOf(vehicle, "daily_rate") || 0);
  const weeklyRate = Number(textOf(vehicle, "weekly_rate") || 0);
  const deposit = Number(textOf(vehicle, "security_deposit") || 0);
  document.querySelector('.vehicle-detail-layout h1').textContent = name;
  document.querySelector('.breadcrumb .current').textContent = name;
  const breadcrumbVehicleLink = document.querySelector(".breadcrumb a[href='vehicle-details.html']");
  if (breadcrumbVehicleLink) breadcrumbVehicleLink.textContent = name;
  document.querySelector('.vehicle-detail-price').innerHTML = `₹${dailyRate.toLocaleString("en-IN")} <span>/ day</span>`;
  const img = document.querySelector('.vehicle-detail-img img');
  if (img) {
    img.src = textOf(vehicle, 'image_url');
    img.alt = name;
  }
  const statusBadge = document.querySelector(".vehicle-detail-layout .badge");
  if (statusBadge) {
    statusBadge.textContent = available ? "Available" : "Rented";
    statusBadge.className = `badge ${available ? "badge-available" : "badge-cancelled"}`;
  }
  const detailDescription = document.querySelector(".vehicle-description");
  if (detailDescription) detailDescription.textContent = textOf(vehicle, "description");

  const specValues = document.querySelectorAll(".vehicle-specs .spec-item .spec-value");
  if (specValues[0]) specValues[0].textContent = textOf(vehicle, "type_label");
  if (specValues[1]) specValues[1].textContent = textOf(vehicle, "fuel_type");
  if (specValues[2]) specValues[2].textContent = textOf(vehicle, "transmission");
  if (specValues[3]) specValues[3].textContent = `${textOf(vehicle, "seats")} Persons`;
  if (specValues[4]) specValues[4].textContent = textOf(vehicle, "engine");
  if (specValues[5]) specValues[5].textContent = textOf(vehicle, "model_year");

  const pricingRows = document.querySelectorAll(".card .card-body > div strong");
  if (pricingRows[0]) pricingRows[0].textContent = `₹${dailyRate.toLocaleString("en-IN")}`;
  if (pricingRows[1]) pricingRows[1].textContent = `₹${weeklyRate.toLocaleString("en-IN")}`;
  if (pricingRows[2]) pricingRows[2].textContent = `₹${deposit.toLocaleString("en-IN")}`;
  const action = document.querySelector('a[href="booking.html"]');
  action.href = `booking.html?vehicle_id=${id}`;
  if (!available) {
    action.classList.remove('btn-primary');
    action.classList.add('btn-outline');
    action.textContent = 'Not Available';
    action.addEventListener('click', (e) => e.preventDefault());
  }
});
