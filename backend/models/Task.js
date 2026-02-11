const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    title: { type: String, required: true, trim: true, maxlength: 120 },
    description: { type: String, trim: true, default: "" },
    status: { type: String, enum: ["OPEN", "DONE"], default: "OPEN", index: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Task", taskSchema);
