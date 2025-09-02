// backend/models/Event.js
import mongoose from "mongoose";

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  type: String,
  startDate: { type: Date, required: true },
  endDate: Date,
  location: String,
  author: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  archived: { type: Boolean, default: false },
}, { timestamps: true });

export default mongoose.model("Event", eventSchema);
