import mongoose from "mongoose";

const labSchema = new mongoose.Schema({
  name: String,
  location: String,
  contact: String
});

export default mongoose.model("Lab", labSchema);
