const mongoose = require("mongoose");

const caseSchema = new mongoose.Schema(
  {
    customer_id: {
      type: String,
      ref: "Customer",
      required: true,
    },

    assigned_to: {
      type: String,
      ref: "User",
      required: true,
    },

    priority: {
      type: String,
      enum: ["Low", "Medium", "High"],
      default: "Medium",
    },

    status: {
      type: String,
      enum: ["Open", "In Progress", "Resolved", "Closed"],
      default: "Open",
    },
  },
  
);

module.exports = mongoose.model("Case", caseSchema);
