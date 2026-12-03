
import React, { useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function Register() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.name.trim() === "") {
      setError("Name is required.");
      return;
    }

    if (formData.email.trim() === "") {
      setError("Email is required.");
      return;
    }

    if (formData.password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }

    setMessage("");
    setError("");

    try {
      const response = await api.post(
        "/api/auth/register",
        formData
      );

      setMessage(response.data.message);

      setFormData({
        name: "",
        email: "",
        password: ""
      });

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Registration failed. Please try again."
      );
    }
  };

  return (
   <div className="register-page">
  <div className="register-container">
      <h2>Create Account</h2>

      <p>Register to access Employee Management System</p>

      {message && <p style={{ color: "green" }}>{message}</p>}

      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Enter your password"
          value={formData.password}
          onChange={handleChange}
          minLength="8"
          required
        />

        <button type="submit">Register</button>

      </form>

      <p>
        Already have an account? <Link to="/login">Login here</Link>
      </p>

     </div>
</div>
  );
}

export default Register;
