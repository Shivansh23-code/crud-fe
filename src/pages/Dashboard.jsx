import { useEffect, useState } from "react";
import { api } from "../api/client";
import Navbar from "../components/Navbar";
import "../styles/dashboard.css";

export default function Dashboard() {
    const [users, setUsers] = useState([]);

    const fetchUsers = async () => {
        try {
            const data = await api("/users");
            setUsers(data);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    return (
    <div className="dashboard-container">
      <Navbar />

      <div className="dashboard">
        <div className="dashboard-header">
          <h2>User Management</h2>
          <button className="refresh-btn" onClick={fetchUsers}>
            Refresh Data
          </button>
        </div>

        <div className="grid">
          {users.map((u) => (
            <div key={u.id} className="user-card">
              <h3>{u.userName}</h3>
              <p>{u.email}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}