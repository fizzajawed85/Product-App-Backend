const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
const productRouter = require("./routes/productRouter");

app.use(cors());
app.use(express.json());

// Serve static files from public folder
app.use(express.static(path.join(__dirname, "public"))); 

// Product API route
app.use("/product", productRouter);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
