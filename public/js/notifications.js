// Sample data – in real app, fetch from API
const lowStockItems = [
  { name: "Cement (CEM III N)", quantity: 12, unit: "bags" },
  { name: "Iron Bar 16mm", quantity: 8, unit: "pieces" },
  { name: "Wheelbarrow", quantity: 6, unit: "units" },
  { name: "Wire Mesh", quantity: 15, unit: "sheets" },
];

const transitItems = [
  { name: "Cement (CEM II N)", quantity: 200, unit: "bags", eta: "12 Apr" },
  { name: "Iron Bars 12mm", quantity: 500, unit: "pcs", eta: "14 Apr" },
  { name: "Iron Sheets (Blue)", quantity: 300, unit: "sheets", eta: "15 Apr" },
];

// Render notifications
function renderNotifications() {
  const lowStockContainer = document.getElementById("lowStockNotifications");
  const transitContainer = document.getElementById("transitNotifications");

  // Low stock
  if (lowStockItems.length === 0) {
    lowStockContainer.innerHTML =
      '<div class="empty-notice">No low stock alerts</div>';
  } else {
    lowStockContainer.innerHTML = lowStockItems
      .map(
        (item) => `
      <div class="notification-item unread" onclick="window.location.href='inventory.html'">
        <div class="notification-icon icon-low"><i class="fa-solid fa-cubes"></i></div>
        <div class="notification-content">
          <div class="notification-title">${item.name}</div>
          <div class="notification-desc">Only ${item.quantity} ${item.unit} left</div>
          <div class="notification-time"><i class="fa-regular fa-clock"></i> Reorder needed</div>
        </div>
      </div>
    `,
      )
      .join("");
  }

  // Transit
  if (transitItems.length === 0) {
    transitContainer.innerHTML =
      '<div class="empty-notice">No shipments in transit</div>';
  } else {
    transitContainer.innerHTML = transitItems
      .map(
        (item) => `
      <div class="notification-item" onclick="window.location.href='inventory.html'">
        <div class="notification-icon icon-transit"><i class="fa-solid fa-truck"></i></div>
        <div class="notification-content">
          <div class="notification-title">${item.name}</div>
          <div class="notification-desc">${item.quantity} ${item.unit} arriving</div>
          <div class="notification-time"><i class="fa-regular fa-calendar"></i> ETA: ${item.eta}</div>
        </div>
      </div>
    `,
      )
      .join("");
  }

  // Update bell badge
  updateBellBadge();
}

function updateBellBadge() {
  const bellBtn = document
    .querySelector(".tb-btn .fa-bell")
    ?.closest(".tb-btn");
  const hasUnread = lowStockItems.length > 0; // you can add a real "read" state
  if (bellBtn) {
    if (hasUnread) {
      bellBtn.classList.add("has-notifications");
    } else {
      bellBtn.classList.remove("has-notifications");
    }
  }
}

// Toggle dropdown
function toggleNotifications(event) {
  event.stopPropagation();
  const dropdown = document.getElementById("notificationDropdown");
  dropdown.classList.toggle("show");
  renderNotifications(); // refresh each time
}

// Mark all as read (demo)
function markAllRead() {
  // In a real app, you'd update state; here we just remove 'unread' class
  document.querySelectorAll(".notification-item").forEach((item) => {
    item.classList.remove("unread");
  });
  const bellBtn = document
    .querySelector(".tb-btn .fa-bell")
    ?.closest(".tb-btn");
  if (bellBtn) bellBtn.classList.remove("has-notifications");
}

// Close when clicking outside
document.addEventListener("click", function (event) {
  const dropdown = document.getElementById("notificationDropdown");
  const bell = document.querySelector(".tb-btn .fa-bell")?.closest(".tb-btn");
  if (!dropdown.contains(event.target) && !bell.contains(event.target)) {
    dropdown.classList.remove("show");
  }
});

// Initialize when DOM ready
document.addEventListener("DOMContentLoaded", function () {
  // Attach click event to bell
  const bellBtn = document
    .querySelector(".tb-btn .fa-bell")
    ?.closest(".tb-btn");
  if (bellBtn) {
    bellBtn.addEventListener("click", toggleNotifications);
  }
  renderNotifications();
});
