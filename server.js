require("dotenv").config();
const express = require("express");
const app = express();

// Middleware
app.use(express.json());
const productRoutes = require("./routes/products");
app.use("/api/products", productRoutes);

// Default route
app.get("/", (req, res) => {
  res.send("Hello World from Express API!");
});

// Choose port (from .env or default to 3000)
const PORT = process.env.PORT || 3000;

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server listening on port ${PORT}...`);
});
