import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema({
  name: String,
  specialty: String,
  email: String,
  phone: String
});

export default mongoose.model("Doctor", doctorSchema);
