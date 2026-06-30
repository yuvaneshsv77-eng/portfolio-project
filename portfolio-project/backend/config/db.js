// config/db.js
// Creates and exports a reusable MySQL connection pool.
// A connection pool is more efficient than opening a new connection per request.

const mysql = require("mysql2/promise");
require("dotenv").config();

const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "portfolio_db",
  port: process.env.DB_PORT || 3306,
  waitForConnections: true,
  connectionLimit: 10, // max number of simultaneous connections
  queueLimit: 0,
});

// Quick test function to verify the DB connection on server startup
async function testConnection() {
  try {
    const connection = await pool.getConnection();
    console.log("✅ MySQL connected successfully.");
    connection.release();
  } catch (error) {
    console.error("❌ MySQL connection failed:", error.message);
  }
}

module.exports = { pool, testConnection };
