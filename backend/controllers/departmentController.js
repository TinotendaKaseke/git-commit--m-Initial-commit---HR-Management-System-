import db from "../config/db.js";

// GET ALL DEPARTMENTS
export const getDepartments = (req, res) => {
  db.query("SELECT * FROM departments", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};

// ADD DEPARTMENT
export const addDepartment = (req, res) => {
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({ message: "Department name required" });
  }

  db.query(
    "INSERT INTO departments (name) VALUES (?)",
    [name],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.status(201).json({ message: "Department created 🔥" });
    }
  );
};

// DELETE DEPARTMENT
export const deleteDepartment = (req, res) => {
  const { id } = req.params;

  db.query(
    "DELETE FROM departments WHERE id = ?",
    [id],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Department deleted" });
    }
  );
};