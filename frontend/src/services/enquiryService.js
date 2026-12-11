
import API from "./api";

export const createEnquiry = async (enquiryData) => {
  const response = await API.post("/enquiries", enquiryData);
  return response.data;
};
