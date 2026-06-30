// server.js
// Entry point for the portfolio backend API.

const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { testConnection } = require("./config/db");
const contactRoutes = require("./routes/contact");

const app = express();
const PORT = process.env.PORT || 5000;

// ---------------------------------------------
// Middleware
// ---------------------------------------------
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || "*", // restrict in production
  })
);
app.use(express.json()); // parse incoming JSON request bodies

// Simple request logger (helpful for beginners to see what's happening)
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.originalUrl}`);
  next();
});

// ---------------------------------------------
// Routes
// ---------------------------------------------
app.get("/", (req, res) => {
  res.json({ message: "Portfolio backend API is running 🚀" });
});

app.use("/", contactRoutes); // exposes POST /contact and GET /messages

// ---------------------------------------------
// 404 handler
// ---------------------------------------------
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found." });
});

// ---------------------------------------------
// Global error handler (catches unexpected errors)
// ---------------------------------------------
app.use((err, req, res, next) => {
  console.error("Unexpected error:", err);
  res.status(500).json({ success: false, message: "Internal server error." });
});

// ---------------------------------------------
// Start server
// ---------------------------------------------
app.listen(PORT, async () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  await testConnection();
});
