
const Property = require("../models/Property");
const Enquiry = require("../models/Enquiry");

const getDashboardStats = async (req, res) => {
  try {
    const [
      totalProperties,
      availableProperties,
      soldProperties,
      rentedProperties,
      totalEnquiries
    ] = await Promise.all([
      Property.countDocuments(),
      Property.countDocuments({ status: "Available" }),
      Property.countDocuments({ status: "Sold" }),
      Property.countDocuments({ status: "Rented" }),
      Enquiry.countDocuments()
    ]);

    return res.status(200).json({
      success: true,
      data: {
        totalProperties,
        availableProperties,
        soldProperties,
        rentedProperties,
        totalEnquiries
      }
    });
  } catch (error) {
    console.error("Dashboard stats error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch dashboard statistics"
    });
  }
};

module.exports = { getDashboardStats };
