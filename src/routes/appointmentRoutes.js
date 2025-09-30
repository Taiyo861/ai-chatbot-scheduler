import express from "express";
import { createAppointment, getAppointments, cancelAppointment } from "../controllers/appointmentController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, createAppointment);
router.get("/", protect, getAppointments);
router.put("/:id/cancel", protect, cancelAppointment);

export default router;

