import mongoose from "mongoose";

const businessSchema = new mongoose.Schema({
  name: { type: String, required: true },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  services: [{ type: String }],
  workingHours: {
    start: { type: String, required: true }, // e.g. "09:00"
    end: { type: String, required: true }    // e.g. "17:00"
  }
}, { timestamps: true });

export default mongoose.model("Business", businessSchema);
