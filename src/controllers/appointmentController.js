import Appointment from "../models/Appointment.js";

export const createAppointment = async (req, res) => {
  try {
    const { userId, businessId, startTime, endTime } = req.body;

    // Conflict check
    const conflict = await Appointment.findOne({
      business: businessId,
      $or: [
        { startTime: { $lt: endTime }, endTime: { $gt: startTime } }
      ]
    });
    if (conflict) {
      return res.status(400).json({ message: "Slot already booked!" });
    }

    const appointment = new Appointment({ user: userId, business: businessId, startTime, endTime });
    await appointment.save();

    res.status(201).json(appointment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find().populate("user business");
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
