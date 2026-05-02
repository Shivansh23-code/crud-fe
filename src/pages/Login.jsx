import { useState } from "react";
import { api } from "../api/client";
import { setToken } from "../utils/auth";
import "../styles/auth.css";

export default function Login() {
  const [form, setForm] = useState({
    name: "",
    password: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await api("/auth/login", "POST", form);
      if(res && res.accessToken) {
        setToken(res.accessToken);
        window.location.href = "/dashboard";
      }else{
        console.error("Login Failed: 'accessToken' missing in response", res);
      }
    } catch (err) {
      alert("Login failed");
    }
  };

  return (
    <div className="auth-container">
      <form className="auth-box" onSubmit={handleSubmit}>
        <h2>Welcome Back</h2>

        <input
          placeholder="Username"
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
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
          <button type="submit" className="btn-primary">Sign In</button>
          <button type="button" className="btn-secondary" onClick={() => window.location.href = '/register'}>
            Sign Up
          </button>
        </div>
      </form>
    </div>
  );
}