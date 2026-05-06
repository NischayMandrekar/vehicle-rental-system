document.addEventListener("DOMContentLoaded", () => {
  const cards = Array.from(document.querySelectorAll(".vehicle-card"));
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
  const logoutLink = document.querySelector(".nav-logout");
  const browseButton = document.querySelector('.hero-actions a[href="#catalog"]');
  const catalogSection = document.getElementById("catalog");

  if (!cards.length) return;

  let activeFilter = "all";

  cards.forEach((card, index) => {
    const title = card.querySelector(".vehicle-card-title")?.textContent?.trim() || "";
    const type = card.querySelector(".type-badge")?.textContent?.trim().toLowerCase() || "";
    const availBadge = card.querySelector(".avail-badge");
    const status = availBadge?.textContent?.trim().toLowerCase() || "available";
    const detailButton = card.querySelector(".vehicle-card-footer a");

    card.dataset.name = title.toLowerCase();
    card.dataset.type = type;
    card.dataset.status = status;

    if (detailButton) {
      detailButton.addEventListener("click", (event) => {
        event.preventDefault();
        detailButton.classList.add("btn-loading");
        detailButton.textContent = "Opening...";
        card.classList.add("detail-opening");
        document.body.classList.add("page-transition");
        const targetUrl = detailButton.getAttribute("href") || "vehicle-details.html";
        const query = new URLSearchParams({
          vehicle: title,
          status
        });

        setTimeout(() => {
          window.location.href = `${targetUrl}?${query.toString()}`;
        }, 650);
      });
    }

    card.classList.add("reveal");
    setTimeout(() => card.classList.add("show"), 90 * index);

    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const rotateX = ((y / rect.height) - 0.5) * -6;
      const rotateY = ((x / rect.width) - 0.5) * 6;
      card.style.transform = `translateY(-4px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((item) => item.classList.remove("active"));
      btn.classList.add("active");
      activeFilter = btn.dataset.filter || "all";
      applyAllFilters();
    });
  });

  browseButton?.addEventListener("click", () => {
    if (!catalogSection) return;
    catalogSection.classList.add("catalog-focus");
    setTimeout(() => {
      catalogSection.classList.remove("catalog-focus");
    }, 1100);
  });

  logoutLink?.addEventListener("click", (event) => {
    if (logoutLink.getAttribute("href") === "#") {
      event.preventDefault();
      const confirmLogout = window.confirm("Do you want to logout?");
      if (confirmLogout) {
        window.location.href = "login.html";
      }
    }
  });

  function applyAllFilters() {
    cards.forEach((card) => card.classList.add("filter-out"));

    setTimeout(() => {
      cards.forEach((card) => {
        card.classList.remove("filter-in");
      const type = card.dataset.type;
      const status = card.dataset.status;

      let matchesFilter = true;
      if (activeFilter === "available") matchesFilter = status === "available";
      else if (activeFilter !== "all") matchesFilter = type === activeFilter;

      card.classList.toggle("is-hidden", !matchesFilter);
      card.classList.remove("filter-out");
      if (matchesFilter) card.classList.add("filter-in");
      });

      updateFilterCounts();
    }, 260);
  }

  function updateFilterCounts() {
    const totalCount = cards.length;
    const carCount = cards.filter((card) => card.dataset.type === "car").length;
    const bikeCount = cards.filter((card) => card.dataset.type === "bike").length;
    const suvCount = cards.filter((card) => card.dataset.type === "suv").length;
    const availableCount = cards.filter((card) => card.dataset.status === "available").length;

    filterButtons.forEach((btn) => {
      const key = btn.dataset.filter;
      if (key === "all") btn.textContent = `All Vehicles (${totalCount})`;
      if (key === "car") btn.textContent = `Cars (${carCount})`;
      if (key === "bike") btn.textContent = `Bikes (${bikeCount})`;
      if (key === "suv") btn.textContent = `SUV (${suvCount})`;
      if (key === "available") btn.textContent = `Available Only (${availableCount})`;
    });
  }

  updateFilterCounts();
  applyAllFilters();
});
