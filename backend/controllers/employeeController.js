import db from "../config/db.js";

// GET


  export const getEmployees = (req, res) => {
  const sql = `
    SELECT 
      employees.id,
      employees.first_name,
      employees.last_name,
      employees.email,
      employees.phone,
      employees.position,
      employees.salary,
      departments.name AS department
    FROM employees
    LEFT JOIN departments
    ON employees.department_id = departments.id
  `;

  db.query(sql, (err, results) => {
    if (err) return res.status(500).json(err);

    res.json(results);
  });
};

// POST

   export const addEmployee = (req, res) => {
  const {
    first_name,
    last_name,
    email,
    phone,
    position,
    salary,
    department_id,
  } = req.body;

  if (!first_name || !last_name || !email) {
    return res.status(400).json({ message: "Required fields missing" });
  }

  const sql = `
    INSERT INTO employees 
    (first_name, last_name, email, phone, position, salary, department_id)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      first_name,
      last_name,
      email,
      phone,
      position,
      salary,
      department_id || null,
    ],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.status(201).json({ message: "Employee added successfully 🚀" });
    }
  );
};

// PUT
export const updateEmployee = (req, res) => {
  const { first_name, last_name, email, phone, position, salary } = req.body;
  const { id } = req.params;

  const sql = `
    UPDATE employees 
    SET first_name=?, last_name=?, email=?, phone=?, position=?, salary=? 
    WHERE id=?
  `;

  db.query(
    sql,
    [first_name, last_name, email, phone, position, salary, id],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Employee updated successfully ✏" });
    }
  );
};

// DELETE
export const deleteEmployee = (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM employees WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json(err);

    res.json({ message: "Employee deleted successfully 🗑️" });
  });
};