
import API from "./api";

export const getProperties = async (params = {}) => {
  const response = await API.get("/properties", { params });
  return response.data;
};

export const getPropertyById = async (id) => {
  const response = await API.get(`/properties/${id}`);
  return response.data;
};

export const createProperty = async (propertyData) => {
  const response = await API.post("/properties", propertyData);
  return response.data;
};

export const updateProperty = async (id, propertyData) => {
  const response = await API.put(`/properties/${id}`, propertyData);
  return response.data;
};

export const deleteProperty = async (id) => {
  const response = await API.delete(`/properties/${id}`);
  return response.data;
};
