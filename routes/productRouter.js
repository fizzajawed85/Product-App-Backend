const express = require("express");
const fs = require("fs");
const path = require("path");
const router = express.Router();

// Use absolute path for Vercel
const filePath = path.join(process.cwd(), "products.json");

// Read products from file
const readProducts = () => {
  if (!fs.existsSync(filePath)) fs.writeFileSync(filePath, "[]");
  return JSON.parse(fs.readFileSync(filePath));
};

// Save products to file
const writeProducts = (data) => {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
};

// CREATE: Add new product
router.post("/", (req, res) => {
  const { name, price, image } = req.body;
  if (!name || !price || !image)
    return res.status(400).json({ error: "All fields required" });

  const products = readProducts();
  const newProduct = {
    id: products.length > 0 ? products[products.length - 1].id + 1 : 1,
    name,
    price,
    image
  };

  products.push(newProduct);
  writeProducts(products);

  res.json(newProduct);
});

// READ: Get all products
router.get("/", (req, res) => res.json(readProducts()));

// READ: Get single product by ID
router.get("/:id", (req, res) => {
  const product = readProducts().find(p => p.id === parseInt(req.params.id));
  product ? res.json(product) : res.status(404).json({ error: "Product not found" });
});

// UPDATE: Update product by ID
router.put("/:id", (req, res) => {
  const { name, price, image } = req.body;
  if (!name || !price || !image)
    return res.status(400).json({ error: "All fields required" });

  const products = readProducts();
  const index = products.findIndex(p => p.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ error: "Product not found" });

  products[index] = { id: products[index].id, name, price, image };
  writeProducts(products);

  res.json(products[index]);
});

// DELETE: Remove product by ID
router.delete("/:id", (req, res) => {
  const products = readProducts();
  const index = products.findIndex(p => p.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ error: "Product not found" });

  const deleted = products.splice(index, 1);
  writeProducts(products);

  res.json({ message: `Deleted product: ${deleted[0].name}` });
});

module.exports = router;
