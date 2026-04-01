// models/upload.model.js

const mongoose = require("mongoose");

const uploadSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      enum: ["Phone", "Refrigerator", "Clothes", "Grocery"],
      required: true,
    },
    fileUrl: {
      type: String,
      required: true,
    },
    fileType: {
      type: String, // image / pdf
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Upload", uploadSchema);