const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema({
  content: { type: String, required: true },
  task: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "Task",
    required: true
  },
  author: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User",
    required: true
  },
  edited: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model("Comment", commentSchema);
