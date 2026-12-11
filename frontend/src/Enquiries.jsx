
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import API from "./services/api";


function Enquiries() {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchEnquiries = async () => {
    try {
      setLoading(true);
      const response = await API.get("/enquiries");
      setEnquiries(response.data.data || response.data);
      setError("");
    } catch (error) {
      console.error(error);
      setError("Unable to load enquiries.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEnquiries();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await API.patch(`/enquiries/${id}/status`, { status });
      fetchEnquiries();
    } catch (error) {
      console.error(error);
      alert("Unable to update enquiry status.");
    }
  };

  const deleteEnquiry = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this enquiry?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/enquiries/${id}`);
      fetchEnquiries();
    } catch (error) {
      console.error(error);
      alert("Unable to delete enquiry.");
    }
  };

  if (loading) return <h2>Loading enquiries...</h2>;

  return (
    <div className="details-page">
      <Link to="/dashboard">Back to Dashboard</Link>

      <h1>Customer Enquiries</h1>

      {error && <p>{error}</p>}

      {!error && enquiries.length === 0 && (
        <p>No enquiries found.</p>
      )}

      {enquiries.map((enquiry) => (
        <div className="property-card" key={enquiry._id}>
          <h3>{enquiry.name}</h3>
          <p>Email: {enquiry.email}</p>
          <p>Phone: {enquiry.phone}</p>
          <p>Message: {enquiry.message}</p>
          <p>
            Property: {enquiry.property?.title || "Property unavailable"}
          </p>
          <p>Current Status: {enquiry.status}</p>

          <select
            value={enquiry.status}
            onChange={(event) =>
              updateStatus(enquiry._id, event.target.value)
            }
          >
            <option value="New">New</option>
            <option value="Contacted">Contacted</option>
            <option value="Closed">Closed</option>
          </select>

          <button onClick={() => deleteEnquiry(enquiry._id)}>
            Delete Enquiry
          </button>
        </div>
      ))}
    </div>
  );
}

export default Enquiries;
