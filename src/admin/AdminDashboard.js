import { useEffect, useState } from "react";
import API from "../api/api";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [stats, setStats] = useState({});

  useEffect(() => {
    API.get("/admin/dashboard").then((res) => setStats(res.data));
  }, []);

  return (
    <div className="admin">
      <h2>Admin Dashboard</h2>
      <div className="cards">
        <div>Users: {stats.users}</div>
        <div>Stores: {stats.stores}</div>
        <div>Ratings: {stats.ratings}</div>
      </div>
    </div>
  );
}

export default AdminDashboard;
