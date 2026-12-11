
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { createProperty } from "./services/propertyService";

function AddProperty() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    location: "",
    price: "",
    propertyType: "Apartment",
    bedrooms: "",
    bathrooms: "",
    area: "",
    imageUrl: "",
    description: ""
  });

  const [message, setMessage] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      const propertyData = {
        ...formData,
        price: Number(formData.price),
        bedrooms: Number(formData.bedrooms),
        bathrooms: Number(formData.bathrooms),
        area: Number(formData.area) || 0
      };

      await createProperty(propertyData);

      setMessage("Property added successfully!");

      setTimeout(() => {
        navigate("/");
      }, 1000);

    } catch (error) {
      console.error(error);
      setMessage(
        error.response?.data?.message ||
        "Unable to add property. Please try again."
      );
    }
  }

  return (
    <div className="details-page">
      <Link to="/">Back to Home</Link>

      <div className="add-property-form">
        <h1>Add New Property</h1>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="title"
            placeholder="Property Title"
            value={formData.title}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="location"
            placeholder="Location"
            value={formData.location}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="price"
            placeholder="Price in Rupees"
            value={formData.price}
            onChange={handleChange}
            min="1"
            required
          />

          <select
            name="propertyType"
            value={formData.propertyType}
            onChange={handleChange}
            required
          >
            <option value="Apartment">Apartment</option>
            <option value="Independent House">Independent House</option>
            <option value="Villa">Villa</option>
            <option value="Plot">Plot</option>
            <option value="Commercial">Commercial</option>
          </select>

          <input
            type="number"
            name="bedrooms"
            placeholder="Number of Bedrooms"
            value={formData.bedrooms}
            onChange={handleChange}
            min="0"
            required
          />

          <input
            type="number"
            name="bathrooms"
            placeholder="Number of Bathrooms"
            value={formData.bathrooms}
            onChange={handleChange}
            min="0"
            required
          />

          <input
            type="number"
            name="area"
            placeholder="Area in sq. ft."
            value={formData.area}
            onChange={handleChange}
            min="0"
          />

          <input
            type="url"
            name="imageUrl"
            placeholder="Property Image URL"
            value={formData.imageUrl}
            onChange={handleChange}
          />

          <textarea
            name="description"
            placeholder="Property Description"
            value={formData.description}
            onChange={handleChange}
            required
          />

          <button type="submit">Add Property</button>
        </form>

        {message && <p>{message}</p>}
      </div>
    </div>
  );
}

export default AddProperty;
