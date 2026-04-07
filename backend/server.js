const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = Number(process.env.PORT || 5000);
const dbConfig = {
  host: process.env.DB_HOST || "db",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "root",
  database: process.env.DB_NAME || "ecommerce",
  port: Number(process.env.DB_PORT || 3306)
};

const db = mysql.createConnection(dbConfig);

db.connect((err) => {
  if (err) {
    console.error("Database connection failed", err);
  } else {
    console.log("Connected to MySQL");
  }
});

app.get("/", (req, res) => {
  res.send("Backend is running");
});

const getProducts = (req, res) => {
  db.query("SELECT * FROM products", (err, result) => {
    if (err) {
      res.status(500).send(err);
    } else {
      res.json(result);
    }
  });
};

app.get("/products", getProducts);
app.get("/api/products", getProducts);

const checkout = (req, res) => {
  const { items } = req.body;

  if (!items || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: "No items in cart" });
  }

  const total = items.reduce((sum, item) => sum + item.price, 0);

  res.json({
    message: `Checkout successful! Total: INR ${total}. Thank you for your purchase.`,
    total,
    items: items.length
  });
};

app.post("/checkout", checkout);
app.post("/api/checkout", checkout);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
