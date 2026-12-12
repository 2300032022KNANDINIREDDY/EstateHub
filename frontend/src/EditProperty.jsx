
import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  getPropertyById,
  updateProperty
} from "./services/propertyService";

function EditProperty() {
  const { id } = useParams();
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
    description: "",
    status: "Available"
  });

  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const response = await getPropertyById(id);

        setFormData({
          title: response.data.title || "",
          location: response.data.location || "",
          price: response.data.price ?? "",
          propertyType: response.data.propertyType || "Apartment",
          bedrooms: response.data.bedrooms ?? 0,
          bathrooms: response.data.bathrooms ?? 0,
          area: response.data.area ?? "",
          imageUrl: response.data.imageUrl || "",
          description: response.data.description || "",
          status: response.data.status || "Available"
        });
      } catch (error) {
        console.error(error);
        setLoadError(true);
        setMessage("Unable to load property. Please try again.");
      }  finally {
  console.log("Finally block executed");
  setLoading(false);
}
    };

    fetchProperty();
  }, [id]);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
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

      await updateProperty(id, propertyData);

      alert("Property updated successfully!");
      navigate(`/property/${id}`);
    } catch (error) {
      console.error(error);
      setMessage(
        error.response?.data?.message ||
        "Unable to update property."
      );
    }
  }

  if (loading) return <h2>Loading property...</h2>;
  if (loadError) {
  return (
    <div className="details-page">
      <Link to="/">Back to Home</Link>
      <h2>{message}</h2>
      <button onClick={() => navigate("/")}>
        Return to Home
      </button>
    </div>
  );
}

  return (
    <div className="details-page">
      <Link to="/">Back to Home</Link>

      <div className="add-property-form">
        <h1>Edit Property</h1>

        <form onSubmit={handleSubmit}>
          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Property Title"
            required
          />

          <input
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="Location"
            required
          />

          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            placeholder="Price"
            min="1"
            required
          />

          <select
            name="propertyType"
            value={formData.propertyType}
            onChange={handleChange}
          >
            <option value="Apartment">Apartment</option>
            <option value="Independent House">Independent House</option>
            <option value="Villa">Villa</option>
            <option value="Plot">Plot</option>
            <option value="Commercial">Commercial</option>
          </select>

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="Available">Available</option>
            <option value="Sold">Sold</option>
            <option value="Rented">Rented</option>
          </select>

          <input
            type="number"
            name="bedrooms"
            value={formData.bedrooms}
            onChange={handleChange}
            placeholder="Bedrooms"
            min="0"
            required
          />

          <input
            type="number"
            name="bathrooms"
            value={formData.bathrooms}
            onChange={handleChange}
            placeholder="Bathrooms"
            min="0"
            required
          />

          <input
            type="number"
            name="area"
            value={formData.area}
            onChange={handleChange}
            placeholder="Area in sq. ft."
            min="0"
          />

          <input
            name="imageUrl"
            type="url"
            value={formData.imageUrl}
            onChange={handleChange}
            placeholder="Image URL"
          />

          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Description"
            required
          />

          <button type="submit">Update Property</button>
        </form>

        {message && <p>{message}</p>}
        
      </div>
    </div>
  );
}

export default EditProperty;
