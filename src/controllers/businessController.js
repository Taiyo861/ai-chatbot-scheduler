import Business from "../models/Business.js";

export const createBusiness = async (req, res) => {
  try {
    const { name, services, workingHours } = req.body;
    const business = new Business({ name, owner: req.user._id, services, workingHours });
    await business.save();
    res.status(201).json(business);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getBusinesses = async (req, res) => {
  try {
    const businesses = await Business.find().populate("owner", "name email");
    res.json(businesses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
