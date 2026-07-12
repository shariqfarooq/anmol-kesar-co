const path = require("path");
const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/images", express.static(path.join(__dirname, "images")));
// Home Route
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

// Products API
app.get("/api/products", (req, res) => {
  const sql = "SELECT * FROM products";

  db.query(sql, (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json({
        message: "Database Error",
      });
    }

    res.json(result);
  });
});
app.post("/api/products", (req, res) => {
  const {
    name,
    category,
    description,
    price,
    image,
    rating,
  } = req.body;

  const sql = `
    INSERT INTO products
    (name, category, description, price, image, rating)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [name, category, description, price, image, rating],
    (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).json({
          message: "Error adding product",
        });
      }

      res.json({
        message: "Product added successfully",
      });
    }
  );
});
app.delete("/api/products/:id", (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM products WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({
        message: "Error deleting product",
      });
    }

    res.json({
      message: "Product deleted successfully",
    });
  });
});
app.put("/api/products/:id", (req, res) => {
  const { id } = req.params;

  const {
    name,
    category,
    description,
    price,
    image,
    rating,
  } = req.body;

  const sql = `
    UPDATE products
    SET
      name = ?,
      category = ?,
      description = ?,
      price = ?,
      image = ?,
      rating = ?
    WHERE id = ?
  `;

  db.query(
    sql,
    [
      name,
      category,
      description,
      price,
      image,
      rating,
      id,
    ],
    (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).json({
          message: "Error updating product",
        });
      }

      res.json({
        message: "Product updated successfully",
      });
    }
  );
});
app.listen(5000, () => {
  console.log("✅ Server running on port 5000");
});