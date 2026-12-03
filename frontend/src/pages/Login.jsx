import { Link, useNavigate } from "react-router-dom";
import React, { useState } from "react";
import api from "../services/api";

function Login() {

  const navigate = useNavigate();
  const [formData, setFormData] = useState({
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

    setMessage("");
    setError("");

    try {
      const response = await api.post(
        "/api/auth/login",
        formData
      );

      const token = response.data.token;

      sessionStorage.setItem("token", token);

      setMessage("Login successful!");

      navigate("/employees");

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Invalid email or password."
      );
    }
  };
  return (
    <div className="login-page">

      <div className="register-container">

        <h2>Welcome Back</h2>

        <p>Login to Employee Management System</p>

        {message && <p style={{ color: "green" }}>{message}</p>}

        {error && <p style={{ color: "red" }}>{error}</p>}

        <form onSubmit={handleSubmit}>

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
            required
          />

          <button type="submit">Login</button>

        </form>

        <p>
          Don't have an account? <Link to="/register">Register here</Link>
        </p>

      </div>
    </div>
  );
}

export default Login;
