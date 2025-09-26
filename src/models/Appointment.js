import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  business: { type: mongoose.Schema.Types.ObjectId, ref: "Business", required: true },
  startTime: { type: Date, required: true },
  endTime: { type: Date, required: true },
  status: { type: String, enum: ["pending", "confirmed", "cancelled"], default: "pending" }
}, { timestamps: true });

export default mongoose.model("Appointment", appointmentSchema);


const conflict = await Appointment.findOne({
  business: businessId,
  $or: [
    { startTime: { $lt: endTime }, endTime: { $gt: startTime } }
  ]
});
if (conflict) throw new Error("Time slot already booked!");
