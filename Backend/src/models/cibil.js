const mongoose = require("mongoose");

const cibilSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    score: {
      type: Number,
      min: 300,
      max: 900,
    },

    lastChecked: {
      type: Date,
    },

    // 🔥 Optional: store last request data (audit/logging)
    lastRequestData: {
      name: String,
      phone: String,
      dob: String,
      pan: String,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Cibil", cibilSchema);