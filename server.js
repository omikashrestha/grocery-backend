const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "grocery-db.cfgauqqwyxf6.eu-north-1.rds.amazonaws.com",
  user: "admin",
  password: "YOUR_PASSWORD",
  database: "grocery"
});

db.connect(err => {
  if (err) {
    console.error("DB connection failed:", err);
  } else {
    console.log("Connected to RDS");
  }
});
const app = express();
app.use(cors());
app.use(express.json());

// HOME
app.get("/", (req, res) => {
  res.send("Backend running");
});

// PRODUCTS
app.get("/products", (req, res) => {
  db.query("SELECT * FROM products", (err, results) => {
    if (err) {
      res.status(500).send(err);
    } else {
      res.json(results);
    }
  });
});

// CART
let cart = [];

app.post("/cart", (req, res) => {
  cart.push(req.body);
  res.send("Added to cart");
});

// CHECKOUT
app.post("/checkout", (req, res) => {
  cart = [];
  res.send("Order placed");
});

app.listen(5007, "0.0.0.0", () => {
  console.log("Server running on port 5007");
});