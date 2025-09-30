import Appointment from "../models/Appointment.js";
import Business from "../models/Business.js";

export const createAppointment = async (req, res) => {
  try {
    const { businessId, startTime, endTime } = req.body;

    const business = await Business.findById(businessId);
    if (!business) return res.status(404).json({ message: "Business not found" });

    // Convert times to JS Date objects
    const start = new Date(startTime);
    const end = new Date(endTime);

    // 1️⃣ Check business working hours
    const [workStartHour, workStartMin] = business.workingHours.start.split(":").map(Number);
    const [workEndHour, workEndMin] = business.workingHours.end.split(":").map(Number);

    const workStart = new Date(start);
    workStart.setHours(workStartHour, workStartMin, 0);

    const workEnd = new Date(start);
    workEnd.setHours(workEndHour, workEndMin, 0);

    if (start < workStart || end > workEnd) {
      return res.status(400).json({ message: "Appointment outside business hours" });
    }

    // 2️⃣ Prevent double booking at same business
    const businessConflict = await Appointment.findOne({
      business: businessId,
      status: { $ne: "cancelled" }, // ignore cancelled
      $or: [
        { startTime: { $lt: end }, endTime: { $gt: start } }
      ]
    });

    if (businessConflict) {
      return res.status(400).json({ message: "Time slot already booked for this business" });
    }

    // 3️⃣ Prevent overlapping for same user
    const userConflict = await Appointment.findOne({
      user: req.user._id,
      status: { $ne: "cancelled" },
      $or: [
        { startTime: { $lt: end }, endTime: { $gt: start } }
      ]
    });

    if (userConflict) {
      return res.status(400).json({ message: "You already have an appointment at this time" });
    }

    // ✅ Save appointment
    const appointment = new Appointment({
      user: req.user._id,
      business: businessId,
      startTime: start,
      endTime: end
    });

    await appointment.save();
    res.status(201).json(appointment);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


export const getAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ user: req.user._id }).populate("business");
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const cancelAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) return res.status(404).json({ message: "Appointment not found" });
    if (appointment.user.toString() !== req.user._id.toString())
      return res.status(401).json({ message: "Not authorized" });

    appointment.status = "cancelled";
    await appointment.save();

    res.json({ message: "Appointment cancelled", appointment });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
