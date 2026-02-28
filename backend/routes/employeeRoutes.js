const express = require("express");
const router = express.Router();
const db = require("../db");

const auth = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");


// 🔥 GET ALL EMPLOYEES (Admin + HR)
router.get("/", auth, authorize(["admin", "hr"]), async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM employees");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// 🔥 CREATE EMPLOYEE (Admin only)
router.post("/", auth, authorize(["admin"]), async (req, res) => {
  const { name, email, department } = req.body;

  try {
    await db.query(
      "INSERT INTO employees (name, email, department) VALUES (?, ?, ?)",
      [name, email, department]
    );

    res.json({ message: "Employee created successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// 🔥 DELETE EMPLOYEE (Admin only)
router.delete("/:id", auth, authorize(["admin"]), async (req, res) => {
  try {
    await db.query("DELETE FROM employees WHERE id = ?", [req.params.id]);
    res.json({ message: "Employee deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


module.exports = router;