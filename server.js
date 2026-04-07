const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "db",
  user: "root",
  password: "root",
  database: "ecommerce"
});

db.connect((err) => {
  if (err) {
    console.log("Database connection failed", err);
  } else {
    console.log("Connected to MySQL");
  }
});

app.get("/", (req, res) => {
  res.send("Backend is running");
});

app.get("/products", (req, res) => {
  db.query("SELECT * FROM products", (err, result) => {
    if (err) {
      res.status(500).send(err);
    } else {
      res.json(result);
    }
  });
});

app.post("/checkout", (req, res) => {
  const { items } = req.body;

  if (!items || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: "No items in cart" });
  }

  const total = items.reduce((sum, item) => sum + item.price, 0);

  // In a real app, you'd process payment here
  // For demo purposes, we'll just simulate a successful checkout

  res.json({
    message: `Checkout successful! Total: ₹${total}. Thank you for your purchase.`,
    total: total,
    items: items.length
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});