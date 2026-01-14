import { useEffect, useState } from "react";
import API from "../api/api";
import "./UserDashboard.css";

function UserDashboard() {
  const [stores, setStores] = useState([]);

  useEffect(() => {
    API.get("/user/stores").then((res) => setStores(res.data));
  }, []);

  return (
    <div className="user">
      <h2>Stores</h2>

      {stores.map((s) => (
        <div className="store" key={s.id}>
          <p><strong>Name:</strong> {s.name}</p>
          <p><strong>Address:</strong> {s.address}</p>
          <p><strong>Rating:</strong> {s.avgRating}</p>
        </div>
      ))}
    </div>
  );
}

export default UserDashboard;
