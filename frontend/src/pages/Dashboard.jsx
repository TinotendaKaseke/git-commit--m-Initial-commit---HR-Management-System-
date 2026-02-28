import { useEffect, useState } from "react";
import API from "../api";

function Dashboard() {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);

  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    position: "",
    salary: "",
    department_id: ""
  });

  const token = localStorage.getItem("token");

  let userRole = null;
  if (token) {
    const decoded = JSON.parse(atob(token.split(".")[1]));
    userRole = decoded.role;
  }

  // ================= FETCH EMPLOYEES =================
  const fetchEmployees = async () => {
    try {
      const res = await API.get("/employees");
      setEmployees(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // ================= FETCH DEPARTMENTS =================
  const fetchDepartments = async () => {
    try {
      const res = await API.get("/departments");
      setDepartments(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // ================= LOAD ON PAGE OPEN =================
  useEffect(() => {
    fetchEmployees();
    fetchDepartments();
  }, []);

  // ================= HANDLE INPUT =================
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ================= ADD EMPLOYEE =================
  const handleAddEmployee = async () => {
    try {
      await API.post("/employees", formData);

      setFormData({
        first_name: "",
        last_name: "",
        email: "",
        phone: "",
        position: "",
        salary: "",
        department_id: ""
      });

      fetchEmployees();
    } catch (err) {
      alert("Failed to add employee (Admin only)");
    }
  };

  // ================= DELETE EMPLOYEE =================
  const handleDelete = async (id) => {
    try {
      await API.delete(`/employees/${id}`);
      fetchEmployees();
    } catch (err) {
      alert("Delete failed (Admin only)");
    }
  };

  // ================= LOGOUT =================
  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "Arial" }}>
      
      {/* Sidebar */}
      <div style={{
        width: "220px",
        background: "#1e293b",
        color: "white",
        padding: "20px"
      }}>
        <h2>HR System</h2>
        <hr />
        <p>Dashboard</p>
        <p>Employees</p>
        <p>Departments</p>

        <button
          onClick={handleLogout}
          style={{
            marginTop: "20px",
            padding: "8px",
            background: "red",
            color: "white",
            border: "none",
            cursor: "pointer"
          }}
        >
          Logout
        </button>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, padding: "30px", background: "#f1f5f9" }}>
        
        <h2>Employee Dashboard</h2>

        {/* Add Employee */}
        <div style={{
          background: "white",
          padding: "20px",
          borderRadius: "8px",
          marginBottom: "30px"
        }}>
          <h3>Add Employee</h3>

          <div style={{ display: "grid", gap: "10px" }}>
            <input name="first_name" placeholder="First Name" value={formData.first_name} onChange={handleChange} />
            <input name="last_name" placeholder="Last Name" value={formData.last_name} onChange={handleChange} />
            <input name="email" placeholder="Email" value={formData.email} onChange={handleChange} />
            <input name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} />
            <input name="position" placeholder="Position" value={formData.position} onChange={handleChange} />
            <input name="salary" placeholder="Salary" value={formData.salary} onChange={handleChange} />

            <select name="department_id" value={formData.department_id} onChange={handleChange}>
              <option value="">Select Department</option>
              {departments.map((dept) => (
                <option key={dept.id} value={dept.id}>
                  {dept.name}
                </option>
              ))}
            </select>

            <button
              onClick={handleAddEmployee}
              style={{
                background: "#2563eb",
                color: "white",
                padding: "10px",
                border: "none",
                cursor: "pointer"
              }}
            >
              Add Employee
            </button>
          </div>
        </div>

        {/* Employee List */}
        <div style={{
          background: "white",
          padding: "20px",
          borderRadius: "8px"
        }}>
          <h3>Employee List</h3>

          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#e2e8f0" }}>
                <th>Name</th>
                <th>Email</th>
                <th>Position</th>
                <th>Department</th>
                <th>Salary</th>
                {userRole === "admin" && <th>Action</th>}
              </tr>
            </thead>

            <tbody>
              {employees.map((emp) => (
                <tr key={emp.id}>
                  <td>{emp.first_name} {emp.last_name}</td>
                  <td>{emp.email}</td>
                  <td>{emp.position}</td>
                  <td>{emp.department}</td>
                  <td>{emp.salary}</td>

                  {userRole === "admin" && (
                    <td>
                      <button
                        onClick={() => handleDelete(emp.id)}
                        style={{
                          background: "red",
                          color: "white",
                          border: "none",
                          padding: "5px 10px",
                          cursor: "pointer"
                        }}
                      >
                        Delete
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>

        </div>

      </div>
    </div>
  );
}

export default Dashboard;