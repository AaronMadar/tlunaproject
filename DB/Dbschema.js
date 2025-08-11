import mongoose from "mongoose";

const tevatSchema = new mongoose.Schema({
  category: String,
  description: String,
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Tevat", tevatSchema);
