import { useState } from "react";
import { api } from "../api/client";
import "../styles/auth.css";

export default function Register() {
  const [form, setForm] = useState({
    userName: "",
    email: "",
    password: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api("/auth/register", "POST", form);
      alert("Registered successfully");
      window.location.href = "/";
    } catch (err) {
      alert("Registration failed");
    } 
  };
  
  return (
    <div className="auth-container">
      <form className="auth-box" onSubmit={handleSubmit}>
        <h2>Register</h2>

        <input
          placeholder="Username"
          onChange={(e) =>
            setForm({ ...form, userName: e.target.value })
          }
        />

        <input
          placeholder="Email"
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        />

        <div className="button-group">
      <button type="submit" className="btn-primary">Sign Up</button>
      <button type="button" className="btn-secondary" onClick={() => window.location.href='/'}>
        Sign In
      </button>
    </div>
      </form>
    </div>
  );
}