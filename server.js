// server.js
const express = require("express");
const cors = require("cors");
const os = require("os");
const http = require("http");
const productsRoute = require("./routes/products");

const app = express();
const PORT = 4000;

// Middleware
app.use(cors());
app.use(express.json());

// Log every request method and URL using http module
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});
app.get("/", (req, res) => {
  res.send("Welcome to the E-Commerce API 💻");
});
// Routes
app.use("/products", productsRoute);

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);

  // Print system info using os module
  console.log("🖥 System Info:");
  console.log(`Platform: ${os.platform()}`);
  console.log(`CPU Cores: ${os.cpus().length}`);
  console.log(`Total Memory: ${(os.totalmem() / 1024 / 1024).toFixed(2)} MB`);
});
