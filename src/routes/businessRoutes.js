import express from "express";
import { createBusiness, getBusinesses } from "../controllers/businessController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, createBusiness);
router.get("/", getBusinesses);

export default router;
