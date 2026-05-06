document.addEventListener('DOMContentLoaded', async () => {
  const grid = document.querySelector('.vehicles-grid');
  if (!grid) return;
  const filterButtons = [...document.querySelectorAll(".filter-bar .filter-btn")];
  const res = await apiRequest('api/vehicles/list.php');
  if (!res.ok) return;
  const vehicles = [...res.xml.querySelectorAll('vehicle')];
  grid.innerHTML = vehicles.map((v) => {
    const id = textOf(v, 'id');
    const name = textOf(v, 'name');
    const category = textOf(v, 'category');
    const fuel = textOf(v, 'fuel_type');
    const seats = textOf(v, 'seats');
    const transmission = textOf(v, 'transmission');
    const daily = textOf(v, 'daily_rate');
    const image = textOf(v, 'image_url');
    const available = textOf(v, 'is_available') === '1';
    return `<div class="vehicle-card" data-filter-type="${category}" data-filter-status="${available ? "available" : "rented"}"><div class="vehicle-card-img"><img src="${image}" alt="${name}" loading="lazy" /><span class="type-badge">${category.toUpperCase()}</span><span class="avail-badge">${available ? 'Available' : 'Rented'}</span></div><div class="vehicle-card-body"><div class="vehicle-card-title">${name}</div><div class="vehicle-card-meta"><span>${fuel}</span><span>${seats} Seats</span><span>${transmission}</span></div><div class="vehicle-card-footer"><div class="vehicle-price">₹${Number(daily).toLocaleString("en-IN")} <span>/ day</span></div><a href="vehicle-details.html?id=${id}" class="btn btn-primary btn-sm">View Details</a></div></div></div>`;
  }).join('');

  const cards = [...document.querySelectorAll(".vehicle-card")];
  const total = cards.length;
  const car = cards.filter((c) => c.dataset.filterType === "car").length;
  const bike = cards.filter((c) => c.dataset.filterType === "bike").length;
  const suv = cards.filter((c) => c.dataset.filterType === "suv").length;
  const available = cards.filter((c) => c.dataset.filterStatus === "available").length;

  filterButtons.forEach((btn) => {
    const key = btn.dataset.filter || "all";
    if (key === "all") btn.textContent = `All Vehicles (${total})`;
    if (key === "car") btn.textContent = `Cars (${car})`;
    if (key === "bike") btn.textContent = `Bikes (${bike})`;
    if (key === "suv") btn.textContent = `SUV (${suv})`;
    if (key === "available") btn.textContent = `Available Only (${available})`;

    btn.addEventListener("click", () => {
      filterButtons.forEach((x) => x.classList.remove("active"));
      btn.classList.add("active");
      cards.forEach((card) => {
        const match =
          key === "all" ||
          (key === "available" && card.dataset.filterStatus === "available") ||
          card.dataset.filterType === key;
        card.style.display = match ? "" : "none";
      });
    });
  });
});
