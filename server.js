const express = require("express");
const cors = require("cors");
const path = require("path");
const productRouter = require("./routes/productRouter");

const app = express();

app.use(cors());
app.use(express.json());

// Serve static files (images, etc.)
app.use(express.static(path.join(process.cwd(), "public")));

// Root route
app.get("/", (req, res) => {
  res.send("Backend is running! Use /product to fetch data.");
});

// Product API route
app.use("/product", productRouter);

// Vercel dynamically assigns port
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
