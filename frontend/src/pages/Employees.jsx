import React, { useEffect, useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function Employees() {

  const navigate = useNavigate();
  const [employees, setEmployees] = useState([]);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [success, setSuccess] = useState("");
  const [formData, setFormData] = useState({
    employeeCode: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    department: "",
    jobTitle: "",
    salary: "",
    hireDate: ""
  });

  const fetchEmployees = async () => {
    try {
      const response = await api.get("/api/employees");
      setEmployees(response.data);
    } catch (err) {
      setError("Failed to load employees. Please login again.");
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  const handleEdit = (employee) => {
    setEditingId(employee.id);

    setFormData({
      employeeCode: employee.employeeCode,
      firstName: employee.firstName,
      lastName: employee.lastName,
      email: employee.email,
      phone: employee.phone || "",
      department: employee.department,
      jobTitle: employee.jobTitle || "",
      salary: employee.salary,
      hireDate: employee.hireDate || ""
    });

    setShowForm(true);
    setError("");
    setSuccess("");
  };

  const handleView = (employee) => {
    setSelectedEmployee(employee);
    setShowForm(false);
    setEditingId(null);
    setError("");
    setSuccess("");
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (!confirmDelete) {
      return;
    }

    setError("");
    setSuccess("");

    try {
      await api.delete(`/api/employees/${id}`);

      setSuccess("Employee deleted successfully!");

      await fetchEmployees();

    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to delete employee."
      );
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    // Required field validation
    if (!formData.employeeCode.trim()) {
      setError("Employee code is required.");
      return;
    }

    if (formData.employeeCode.trim().length > 10) {
      setError("Employee code cannot exceed 10 characters.");
      return;
    }

    if (!formData.firstName.trim()) {
      setError("First name is required.");
      return;
    }

    if (!formData.lastName.trim()) {
      setError("Last name is required.");
      return;
    }

    if (!formData.email.trim()) {
      setError("Email is required.");
      return;
    }

    if (!formData.department.trim()) {
      setError("Department is required.");
      return;
    }

    if (formData.phone.length > 20) {
      setError("Phone number cannot exceed 20 characters.");
      return;
    }

    if (!formData.salary || Number(formData.salary) <= 0) {
      setError("Salary must be greater than zero.");
      return;
    }

    try {
      const payload = {
        ...formData,
        employeeCode: formData.employeeCode.trim(),
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        email: formData.email.trim(),
        department: formData.department.trim(),
        phone: formData.phone.trim(),
        jobTitle: formData.jobTitle.trim(),
        salary: Number(formData.salary),
        hireDate: formData.hireDate || null
      };

      if (editingId) {
        await api.put(`/api/employees/${editingId}`, payload);
        setSuccess("Employee updated successfully!");
      } else {
        await api.post("/api/employees", payload);
        setSuccess("Employee added successfully!");
      }

      setFormData({
        employeeCode: "",
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        department: "",
        jobTitle: "",
        salary: "",
        hireDate: ""
      });

      setEditingId(null);
      setShowForm(false);

      await fetchEmployees();

    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to save employee."
      );
    }
  };
  const handleLogout = () => {
    sessionStorage.removeItem("token");
    navigate("/login");
  };
  return (
    <div className="dashboard-container">

      <div className="dashboard-header">

        <div>
          <h2>Employee Management</h2>
          <p>Manage and organize your employees</p>
        </div>

        <div className="dashboard-actions">

          <button
            type="button"
            className="add-button"
            onClick={() => {
              setShowForm(!showForm);
              setEditingId(null);
              setError("");
              setSuccess("");

              setFormData({
                employeeCode: "",
                firstName: "",
                lastName: "",
                email: "",
                phone: "",
                department: "",
                jobTitle: "",
                salary: "",
                hireDate: ""
              });
            }}
          >
            {showForm ? "Close Form" : "+ Add Employee"}
          </button>

          <button
            type="button"
            className="logout-button"
            onClick={handleLogout}
          >
            Logout
          </button>

        </div>

      </div>



      {success && <p className="success-message">{success}</p>}
      {error && <p className="error-message">{error}</p>}

      {showForm && (
        <div className="employee-card">
          <h2>{editingId ? "Edit Employee" : "Add New Employee"}</h2>

          <form className="employee-form" onSubmit={handleSubmit}>

            <input
              type="text"
              name="employeeCode"
              placeholder="Employee Code"
              value={formData.employeeCode}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="firstName"
              placeholder="First Name"
              value={formData.firstName}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="lastName"
              placeholder="Last Name"
              value={formData.lastName}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="phone"
              placeholder="Phone"
              value={formData.phone}
              onChange={handleChange}
            />

            <input
              type="text"
              name="department"
              placeholder="Department"
              value={formData.department}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="jobTitle"
              placeholder="Job Title"
              value={formData.jobTitle}
              onChange={handleChange}
            />

            <input
              type="number"
              name="salary"
              placeholder="Salary"
              value={formData.salary}
              onChange={handleChange}
              min="0.01"
              step="0.01"
              required
            />

            <label>Hire Date</label>

            <input
              type="date"
              name="hireDate"
              value={formData.hireDate}
              onChange={handleChange}
            />

            <button type="submit">
              {editingId ? "Update Employee" : "Save Employee"}
            </button>

          </form>
        </div>
      )}

      {selectedEmployee && (
        <div className="employee-card">
          <div className="employee-card-header">
            <h2>Employee Details</h2>

            <button
              type="button"
              onClick={() => setSelectedEmployee(null)}
            >
              Close
            </button>
          </div>

          <div className="employee-details">
            <p><strong>ID:</strong> {selectedEmployee.id}</p>
            <p><strong>Employee Code:</strong> {selectedEmployee.employeeCode}</p>
            <p><strong>First Name:</strong> {selectedEmployee.firstName}</p>
            <p><strong>Last Name:</strong> {selectedEmployee.lastName}</p>
            <p><strong>Email:</strong> {selectedEmployee.email}</p>
            <p><strong>Phone:</strong> {selectedEmployee.phone || "N/A"}</p>
            <p><strong>Department:</strong> {selectedEmployee.department}</p>
            <p><strong>Job Title:</strong> {selectedEmployee.jobTitle || "N/A"}</p>
            <p><strong>Salary:</strong> ₹{selectedEmployee.salary}</p>
            <p><strong>Hire Date:</strong> {selectedEmployee.hireDate || "N/A"}</p>
            <p><strong>Created At:</strong> {selectedEmployee.createdAt || "N/A"}</p>
            <p><strong>Updated At:</strong> {selectedEmployee.updatedAt || "N/A"}</p>
          </div>
        </div>
      )}

      <div className="employee-card">

        <div className="employee-card-header">
          <h2>All Employees ({employees.length})</h2>
        </div>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <div className="table-wrapper">
          <table className="employee-table">

            <thead>
              <tr>
                <th>ID</th>
                <th>Employee Code</th>
                <th>Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {employees.length > 0 ? (
                employees.map((employee) => (
                  <tr key={employee.id}>
                    <td>{employee.id}</td>
                    <td>{employee.employeeCode}</td>
                    <td>
                      {employee.firstName} {employee.lastName}
                    </td>
                    <td>{employee.email}</td>
                    <td>{employee.department}</td>
                    <td>
                      <button
                        type="button"
                        className="view-button"
                        onClick={() => handleView(employee)}
                      >
                        View
                      </button>
                      <button
                        className="edit-button"
                        onClick={() => handleEdit(employee)}
                      >Edit
                      </button>
                      <button
                        type="button"
                        className="delete-button"
                        onClick={() => handleDelete(employee.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" style={{ textAlign: "center" }}>
                    No employees found
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>

      </div>

    </div>
  );
}

export default Employees;
