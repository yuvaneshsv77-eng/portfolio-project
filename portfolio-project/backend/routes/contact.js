// routes/contact.js
// Defines the REST API endpoints related to the contact form.

const express = require("express");
const { body, validationResult } = require("express-validator");
const { pool } = require("../config/db");

const router = express.Router();

// ---------------------------------------------
// Validation rules for incoming contact form data
// ---------------------------------------------
const contactValidationRules = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Name is required.")
    .isLength({ min: 2, max: 100 })
    .withMessage("Name must be between 2 and 100 characters."),

  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required.")
    .isEmail()
    .withMessage("Please provide a valid email address.")
    .isLength({ max: 150 })
    .withMessage("Email must be under 150 characters."),

  body("message")
    .trim()
    .notEmpty()
    .withMessage("Message is required.")
    .isLength({ min: 10, max: 2000 })
    .withMessage("Message must be between 10 and 2000 characters."),
];

// ---------------------------------------------
// POST /contact
// Saves a new contact message into the database
// ---------------------------------------------
router.post("/contact", contactValidationRules, async (req, res) => {
  // 1. Check validation results
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: errors.array()[0].msg, // send the first error message
      errors: errors.array(),
    });
  }

  const { name, email, message } = req.body;

  try {
    // 2. Insert into MySQL using a parameterized query (prevents SQL injection)
    const [result] = await pool.query(
      "INSERT INTO contact_messages (name, email, message) VALUES (?, ?, ?)",
      [name, email, message]
    );

    return res.status(201).json({
      success: true,
      message: "Your message has been sent successfully!",
      data: { id: result.insertId, name, email },
    });
  } catch (error) {
    console.error("Error saving contact message:", error.message);
    return res.status(500).json({
      success: false,
      message: "Something went wrong on our end. Please try again later.",
    });
  }
});

// ---------------------------------------------
// GET /messages
// Returns all stored contact messages (for admin/internal use)
// In production, this route should be protected with authentication.
// ---------------------------------------------
router.get("/messages", async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT id, name, email, message, created_at FROM contact_messages ORDER BY created_at DESC"
    );

    return res.status(200).json({
      success: true,
      count: rows.length,
      data: rows,
    });
  } catch (error) {
    console.error("Error fetching messages:", error.message);
    return res.status(500).json({
      success: false,
      message: "Unable to fetch messages right now.",
    });
  }
});

module.exports = router;
