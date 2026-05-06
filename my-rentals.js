document.addEventListener("DOMContentLoaded", () => {
  const tableRows = Array.from(document.querySelectorAll("table tbody tr"));
  const filterButtons = Array.from(document.querySelectorAll(".filter-bar .filter-btn"));
  const statCards = Array.from(document.querySelectorAll(".stats-grid .stat-card"));

  if (!tableRows.length) return;

  tableRows.forEach((row) => {
    const badge = row.querySelector("td:nth-child(8) .badge");
    let statusText = "unknown";
    if (badge?.classList.contains("badge-active")) statusText = "active";
    else if (badge?.classList.contains("badge-pending")) statusText = "pending";
    else if (badge?.classList.contains("badge-returned")) statusText = "returned";
    else statusText = badge ? badge.textContent.trim().toLowerCase() : "unknown";
    const hasPayButton = !!Array.from(row.querySelectorAll(".actions-cell .btn, .actions-cell a")).find((element) =>
      element.textContent.trim().toLowerCase() === "pay" || element.textContent.trim().toLowerCase() === "complete payment"
    );
    row.dataset.status = statusText;
    row.dataset.paymentDone = hasPayButton ? "false" : "true";
    renderAction(row);
  });

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      applyFilter(button.dataset.filter || "all");
    });
  });

  function applyFilter(filterKey) {
    tableRows.forEach((row) => {
      const shouldShow = filterKey === "all" || row.dataset.status === filterKey;
      row.classList.toggle("rental-hidden", !shouldShow);
    });
  }

  function updateStatsAndFilters() {
    const total = tableRows.length;
    const active = tableRows.filter((row) => row.dataset.status === "active").length;
    const pending = tableRows.filter((row) => row.dataset.status === "pending").length;
    const returned = tableRows.filter((row) => row.dataset.status === "returned").length;
    const cancelled = tableRows.filter((row) => row.dataset.status === "cancelled").length;

    setStatValue("Total", total, statCards);
    setStatValue("Active", active, statCards);
    setStatValue("Pending", pending, statCards);
    setStatValue("Returned", returned, statCards);
    setStatValue("Booking Cancelled", cancelled, statCards);

    filterButtons.forEach((button) => {
      const key = button.dataset.filter;
      if (key === "all") button.textContent = `All (${total})`;
      if (key === "active") button.textContent = `Active (${active})`;
      if (key === "pending") button.textContent = `Pending (${pending})`;
      if (key === "returned") button.textContent = `Returned (${returned})`;
      if (key === "cancelled") button.textContent = `Booking Cancelled (${cancelled})`;
    });
  }

  function setStatValue(label, value, cards) {
    cards.forEach((card) => {
      const currentLabel = card.querySelector(".stat-label")?.textContent?.trim().toLowerCase() || "";
      if (currentLabel === label.toLowerCase()) {
        const valueElement = card.querySelector(".stat-value");
        if (valueElement) valueElement.textContent = String(value);
      }
    });
  }

  function renderAction(row) {
    const actionsCell = row.querySelector(".actions-cell");
    if (!actionsCell) return;
    const status = row.dataset.status;
    const paymentDone = row.dataset.paymentDone === "true";

    actionsCell.innerHTML = "";

    if (status === "active" && !paymentDone) {
      const paymentLink = document.createElement("a");
      paymentLink.href = "payment.html";
      paymentLink.className = "btn btn-primary btn-sm";
      paymentLink.textContent = "Complete Payment";
      paymentLink.style.display = "block";
      paymentLink.style.marginBottom = "4px";
      actionsCell.appendChild(paymentLink);

      const cancelButton = document.createElement("button");
      cancelButton.className = "btn btn-outline btn-sm";
      cancelButton.style.color = "#ef4444";
      cancelButton.style.borderColor = "#ef4444";
      cancelButton.style.width = "100%";
      cancelButton.textContent = "Cancel Booking";
      cancelButton.addEventListener("click", () => {
        const vehicleName = row.querySelector(".td-vehicle")?.textContent?.trim() || "this vehicle";
        if (confirm(`Are you sure you want to cancel the booking for ${vehicleName}?`)) {
          const statusCell = row.querySelector("td:nth-child(8)");
          if (statusCell) statusCell.innerHTML = '<span class="badge badge-cancelled">Booking Cancelled</span>';
          row.dataset.status = "cancelled";
          row.classList.add("row-updated");
          setTimeout(() => row.classList.remove("row-updated"), 900);
          renderAction(row);
          updateStatsAndFilters();
        }
      });
      actionsCell.appendChild(cancelButton);
      return;
    }

    if (status === "active" && paymentDone) {
      const returnButton = document.createElement("button");
      returnButton.className = "btn btn-outline btn-sm";
      returnButton.textContent = "Request Return";
      returnButton.addEventListener("click", () => {
        const vehicleName = row.querySelector(".td-vehicle")?.textContent?.trim() || "this vehicle";
        const confirmed = window.confirm(`Send return request for ${vehicleName}?`);
        if (!confirmed) return;

        const statusCell = row.querySelector("td:nth-child(8)");
        if (statusCell) statusCell.innerHTML = '<span class="badge badge-pending">Return Requested</span>';
        row.dataset.status = "pending";
        row.classList.add("row-updated");
        setTimeout(() => row.classList.remove("row-updated"), 900);
        renderAction(row);
        updateStatsAndFilters();
      });
      actionsCell.appendChild(returnButton);
      return;
    }

    if (status === "pending") {
      const statusCell = row.querySelector("td:nth-child(8)");
      if (statusCell) statusCell.innerHTML = '<span class="badge badge-pending">Return Requested</span>';

      const awaitingButton = document.createElement("button");
      awaitingButton.className = "btn btn-warning btn-sm";
      awaitingButton.textContent = "Admin Review Pending";
      awaitingButton.disabled = true;
      awaitingButton.style.cursor = "default";
      awaitingButton.style.opacity = "0.75";
      actionsCell.appendChild(awaitingButton);
      return;
    }

    const viewLink = document.createElement("a");
    viewLink.href = "history.html";
    viewLink.className = "btn btn-outline btn-sm";
    viewLink.textContent = "View";
    actionsCell.appendChild(viewLink);
  }

  updateStatsAndFilters();
  applyFilter("all");
});
