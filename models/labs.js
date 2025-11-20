import mongoose from "mongoose";

const LabSchema = new mongoose.Schema({
  name: String,
  price: Number,
  specialty: String
});

export default mongoose.model("Lab", LabSchema);