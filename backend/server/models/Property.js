
const mongoose = require("mongoose");

const propertySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Property title is required"],
      trim: true,
      minlength: [3, "Title must contain at least 3 characters"]
    },

    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
      minlength: [10, "Description must contain at least 10 characters"]
    },

    location: {
      type: String,
      required: [true, "Location is required"],
      trim: true,
      minlength: [2, "Location must contain at least 2 characters"]
    },

    price: {
      type: Number,
      required: [true, "Price is required"],
      min: [1, "Price must be greater than zero"]
    },

    propertyType: {
      type: String,
      required: [true, "Property type is required"],
      enum: {
        values: ["Apartment", "Independent House", "Villa", "Plot", "Commercial"],
        message: "Invalid property type"
      }
    },

    status: {
      type: String,
      enum: ["Available", "Sold", "Rented"],
      default: "Available"
    },

    bedrooms: {
      type: Number,
      default: 0,
      min: [0, "Bedrooms cannot be negative"]
    },

    bathrooms: {
      type: Number,
      default: 0,
      min: [0, "Bathrooms cannot be negative"]
    },

    area: {
      type: Number,
      min: [0, "Area cannot be negative"]
    },

    imageUrl: {
      type: String,
      default: "",
      trim: true,
      validate: {
        validator: function(value) {
          return !value || /^https?:\/\/.+/i.test(value);
        },
        message: "Please enter a valid image URL"
      }
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Property", propertySchema);
