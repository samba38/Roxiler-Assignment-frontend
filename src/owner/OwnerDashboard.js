import { useEffect, useState } from "react";
import API from "../api/api";

const OwnerDashboard = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    API.get("/owner/dashboard")
      .then((res) => setStats(res.data))
      .catch((err) => console.error(err));
  }, []);

  if (!stats) return <h3>Loading...</h3>;

  return (
    <div>
      <h2>Store Ratings</h2>
      <p>Stores: {stats.stores}</p>
      <p>Ratings: {stats.ratings}</p>
      <p>Average Rating: {stats.avgRating}</p>
    </div>
  );
};

export default OwnerDashboard;
