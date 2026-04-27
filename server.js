// 1. DEPENDENCIES
const express = require("express");
const expressSession = require("express-session");
const path = require("path");
const mongoose = require("mongoose");
require("dotenv").config();
const connectDB = require("./config/db");

// 2. INSTANTIATIONS
const app = express();
const port = process.env.PORT || 3000;

// 3. CONFIGURATIONS
connectDB();
//set templating engine to pug
app.set("view engine", "pug");
app.set("views", path.join(__dirname, "views"));

// 4. MIDDLEWARE
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Serve static assets
app.use(express.static(path.join(__dirname, "public")));

//For time
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url} – ${new Date().toLocaleTimeString()}`);
  next();
});

// 5. ROUTES – HTML PAGES(currently)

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
app.post('/sales', (req, res) => {
  res.sendFile(path.join(__dirname, "HTML", "sales.html"))
})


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

// Example POST endpoint for login
app.post("/api/login", (req, res) => {
  const { email, password } = req.body;
  // Demo validation
  if (email === "admin@nyondo.com" && password === "123") {
    res.json({ success: true, redirect: "/dashboard" });
  } else {
    res.status(401).json({ error: "Invalid credentials" });
  }
});

//for the bell icon
app.get("/api/notifications/low-stock", (req, res) => {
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
//This code should be the second last chunk of code
app.use((req, res) => {
  res.status(404).send("Oops! Route not found.");
});

//8 BOOTSTRAPPING SERVER
//This should be the last line of code
app.listen(port, () => console.log(`listening on port ${port}`)); // new
