
import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";

import {
  getPropertyById,
  deleteProperty
} from "./services/propertyService";

import { createEnquiry } from "./services/enquiryService";

function PropertyDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [enquiryData, setEnquiryData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const [enquiryMessage, setEnquiryMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        setLoading(true);

        const response = await getPropertyById(id);
        setProperty(response.data);
        setError("");
      } catch (error) {
        console.error(error);
        setError("Property not found.");
      } finally {
        setLoading(false);
      }
    };

    fetchProperty();
  }, [id]);

  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this property?"
    );

    if (!confirmDelete) return;

    try {
      await deleteProperty(id);
      alert("Property deleted successfully!");
      navigate("/");
    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Unable to delete property"
      );
    }
  };

  function handleEnquiryChange(event) {
    const { name, value } = event.target;

    setEnquiryData((previous) => ({
      ...previous,
      [name]: value
    }));
  }

  async function handleEnquirySubmit(event) {
    event.preventDefault();

    try {
      setSubmitting(true);
      setEnquiryMessage("");

      await createEnquiry({
        ...enquiryData,
        property: id
      });

      setEnquiryMessage("Enquiry submitted successfully!");

      setEnquiryData({
        name: "",
        email: "",
        phone: "",
        message: ""
      });
    } catch (error) {
      console.error(error);
      setEnquiryMessage(
        error.response?.data?.message ||
        "Unable to submit enquiry. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return <h2>Loading property details...</h2>;
  }

  if (error || !property) {
    return (
      <div>
        <h2>Property not found</h2>
        <Link to="/">Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="details-page">
      <Link to="/">Back to Home</Link>

      <button onClick={() => navigate(`/edit-property/${id}`)}>
        Edit Property
      </button>

      <button onClick={handleDelete}>
        Delete Property
      </button>

      <div className="details-container">
        <img
          src={
            property.imageUrl ||
            "https://placehold.co/800x500?text=Property"
          }
          alt={property.title}
        />

        <div className="details-info">
          <h1>{property.title}</h1>
          <p>{property.location}</p>

          <h2 className="price">
            ₹{Number(property.price).toLocaleString("en-IN")}
          </h2>

          <p>{property.bedrooms} Bedrooms</p>
          <p>{property.bathrooms} Bathrooms</p>
          <p>{property.description}</p>
        </div>
      </div>

      <div className="add-property-form">
        <h2>Send an Enquiry</h2>
        <p>Interested in this property? Contact us.</p>

        <form onSubmit={handleEnquirySubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={enquiryData.name}
            onChange={handleEnquiryChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={enquiryData.email}
            onChange={handleEnquiryChange}
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Your Phone Number"
            value={enquiryData.phone}
            onChange={handleEnquiryChange}
            required
          />

          <textarea
            name="message"
            placeholder="Your Message"
            value={enquiryData.message}
            onChange={handleEnquiryChange}
            required
          />

          <button type="submit" disabled={submitting}>
            {submitting ? "Submitting..." : "Submit Enquiry"}
          </button>
        </form>

        {enquiryMessage && <p>{enquiryMessage}</p>}
      </div>
    </div>
  );
}

export default PropertyDetails;
