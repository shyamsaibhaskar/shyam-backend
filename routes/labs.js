import express from "express";
import Lab from "../models/Lab.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const labs = await Lab.find();
    res.json(labs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;

