import mongoose from "mongoose";

const contactSchema = new mongoose.Schema(
  {
    name: String,
    business: String,
    phone: String,
    email: String,
    budget: String,
    type: String,
    message: String
  },
  { timestamps: true }
);

export default mongoose.model("Contact", contactSchema);