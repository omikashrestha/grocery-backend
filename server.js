const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// HOME
app.get("/", (req, res) => {
  res.send("Backend running");
});

// PRODUCTS
app.get("/products", (req, res) => {
  res.json([
    { id: 1, name: "Rice", price: 50 },
    { id: 2, name: "Milk", price: 30 },
    { id: 3, name: "Bread", price: 40 }
  ]);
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