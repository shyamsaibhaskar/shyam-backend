import express from "express";
import Booking from "../models/Booking.js";

const router = express.Router();

// All doctor bookings
router.get("/doctors/:userId", async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.params.userId, type: "doctor" });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// All lab bookings
router.get("/labs/:userId", async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.params.userId, type: "lab" });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create a booking (doctor or lab)
router.post("/", async (req, res) => {
  try {
    const { userId, name, date, time, type } = req.body;
    const booking = new Booking({ userId, name, date, time, type });
    await booking.save();
    res.json({ success: true, booking });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
