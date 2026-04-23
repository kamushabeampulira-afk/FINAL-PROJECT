// 1. DEPENDENCIES
const express = require("express");
const path = require("path");

// 2. INSTANTIATIONS

const app = express();
const PORT = process.env.PORT || 3000;

// 3. CONFIGURATIONS
// (No templating engine needed – we're serving static HTML)

// 4. MIDDLEWARE
// Parse incoming form data (if you add POST forms later)
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Serve static assets (CSS, JS, images) from the "public" folder
app.use(express.static(path.join(__dirname, "public")));

// Optional: Simple request logger
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url} – ${new Date().toLocaleTimeString()}`);
  next();
});

// 5. ROUTES – HTML PAGES

// 1. INDEX/ Landing
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "HTML", "index.html"));
});

// 2. Dashboard
app.get("/dashboard", (req, res) => {
  res.sendFile(path.join(__dirname, "HTML", "dashboard.html"));
});

// 3. Sales
app.get("/sales", (req, res) => {
  res.sendFile(path.join(__dirname, "HTML", "sales.html"));
});

// 4. Inventory
app.get("/inventory", (req, res) => {
  res.sendFile(path.join(__dirname, "HTML", "inventory.html"));
});

// 5. Transport
app.get("/transport", (req, res) => {
  res.sendFile(path.join(__dirname, "HTML", "transport.html"));
});

// 6. Supplier Credit
app.get("/supplier-credit", (req, res) => {
  res.sendFile(path.join(__dirname, "HTML", "supplier-credit.html"));
});

// 7. Deposit Scheme
app.get("/deposit-scheme", (req, res) => {
  res.sendFile(path.join(__dirname, "HTML", "deposit-scheme.html"));
});

// 8. Reports
app.get("/reports", (req, res) => {
  res.sendFile(path.join(__dirname, "HTML", "reports.html"));
});

// 9. Customers
app.get("/customers", (req, res) => {
  res.sendFile(path.join(__dirname, "HTML", "customers.html"));
});

// 10. Suppliers
app.get("/suppliers", (req, res) => {
  res.sendFile(path.join(__dirname, "HTML", "suppliers.html"));
});

// 11. Record Payment
app.get("/record-payment", (req, res) => {
  res.sendFile(path.join(__dirname, "HTML", "record-payment.html"));
});

// 12. Member Statement
app.get("/member-statement", (req, res) => {
  res.sendFile(path.join(__dirname, "HTML", "member-statement.html"));
});

// 13. Users
app.get("/users", (req, res) => {
  res.sendFile(path.join(__dirname, "HTML", "users.html"));
});

// 14. Settings
app.get("/settings", (req, res) => {
  res.sendFile(path.join(__dirname, "HTML", "settings.html"));
});

// 15. Invoice (without ID)
app.get("/invoice", (req, res) => {
  res.sendFile(path.join(__dirname, "HTML", "invoice.html"));
});

// 16. Invoice (with ID parameter – e.g., /invoice/123)
app.get("/invoice/:id", (req, res) => {
  // You can access req.params.id later to load specific invoice data
  res.sendFile(path.join(__dirname, "HTML", "invoice.html"));
});
// 6. API ROUTES (Example – add your own later)

// Example POST endpoint for login (you'll expand this)
app.post("/api/login", (req, res) => {
  const { email, password } = req.body;
  // Demo validation – replace with real auth later
  if (email === "admin@nyondo.com" && password === "123") {
    res.json({ success: true, redirect: "/dashboard" });
  } else {
    res.status(401).json({ error: "Invalid credentials" });
  }
});

// Example GET endpoint for low stock alerts (for the bell icon)
app.get("/api/notifications/low-stock", (req, res) => {
  // Replace with database query later
  res.json([
    { name: "Cement (CEM III N)", quantity: 12, unit: "bags" },
    { name: "Iron Bar 16mm", quantity: 8, unit: "pieces" },
    { name: "Wheelbarrow", quantity: 6, unit: "units" },
  ]);
});

// Example GET endpoint for goods in transit
app.get("/api/notifications/transit", (req, res) => {
  res.json([
    { name: "Cement (CEM II N)", quantity: 200, unit: "bags", eta: "12 Apr" },
    { name: "Iron Bars 12mm", quantity: 500, unit: "pcs", eta: "14 Apr" },
    {
      name: "Iron Sheets (Blue)",
      quantity: 300,
      unit: "sheets",
      eta: "15 Apr",
    },
  ]);
});

// 7. 404 HANDLER – Catch all unmatched routes

app.use((req, res) => {
  res
    .status(404)
    .send(
      '<h1>404 - Page Not Found</h1><p><a href="/dashboard">Go to Dashboard</a></p>',
    );
});
// Or send a simple message:
// res.status(404).send('<h1>404 – Page Not Found</h1>');
// });

// 8. BOOTSTRAP SERVER

app.listen(PORT, () => {
  console.log(`🚀 Server is running at http://localhost:${PORT}`);
  console.log(`📁 Static files served from: ${path.join(__dirname, "public")}`);
  console.log(`📄 HTML pages served from: ${path.join(__dirname, "HTML")}`);
});
