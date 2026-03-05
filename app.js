const express = require("express");
const cors = require("cors");
const path = require("path");

const reportRoutes = require("./routes/report.routes");

const app = express();

// =====================
// Global Middlewares
// =====================
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// =====================
// Static Folder (Images)
// =====================
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// =====================
// Health Check Route
// =====================
app.get("/api/test", (req, res) => {
  res.status(200).json({
    success: true,
    message: "GreenCity API is running 🚀"
  });
});

// =====================
// API Routes
// =====================
app.use("/api", reportRoutes);

// =====================
// 404 Handler
// =====================
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found"
  });
});

module.exports = app;
