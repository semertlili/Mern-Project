const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, default: "" },
  status: { 
    type: String, 
    enum: ["planning", "in-progress", "on-hold", "completed", "cancelled"],
    default: "planning"
  },
  priority: {
    type: String,
    enum: ["low", "medium", "high", "urgent"],
    default: "medium"
  },
  startDate: { type: Date },
  endDate: { type: Date },
  owner: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User",
    required: true
  },
  collaborators: [{ 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User" 
  }],
  categories: [{ 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "Category" 
  }]
}, { timestamps: true });

module.exports = mongoose.model("Project", projectSchema);
