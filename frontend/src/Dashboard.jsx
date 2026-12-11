
import { useState, useEffect } from "react";
import API from "./services/api";
import { Link } from "react-router-dom";

function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await API.get("/dashboard/stats");
        setStats(response.data.data || response.data);
      } catch (error) {
        console.error(error);
        setError("Unable to load dashboard statistics.");
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) return <h2>Loading dashboard...</h2>;
  if (error) return <p>{error}</p>;
  if (!stats) return <p>No dashboard data available.</p>;

  return (
    <div className="details-page">
      <Link to="/">Back to Home</Link>

      <button onClick={() => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  window.location.href = '/login';
}}>
  Logout
</button>

      <h1>EstateHub Dashboard</h1>

      <Link to="/enquiries" className="login-btn">
        Manage Enquiries
      </Link>

      <div className="property-container">
        <div className="property-card">
          <h3>Total Properties</h3>
          <h2>{stats.totalProperties}</h2>
        </div>

        <div className="property-card">
          <h3>Available Properties</h3>
          <h2>{stats.availableProperties}</h2>
        </div>

        <div className="property-card">
          <h3>Sold Properties</h3>
          <h2>{stats.soldProperties}</h2>
        </div>

        <div className="property-card">
          <h3>Rented Properties</h3>
          <h2>{stats.rentedProperties}</h2>
        </div>

        <div className="property-card">
          <h3>Total Enquiries</h3>
          <h2>{stats.totalEnquiries}</h2>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
