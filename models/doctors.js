import mongoose from "mongoose";

const DoctorSchema = new mongoose.Schema({
  name: String,
  spec: String,
  fee: Number,
  rating: Number
});

export default mongoose.model("Doctor", DoctorSchema);