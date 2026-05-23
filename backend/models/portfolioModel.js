import mongoose from "mongoose";

const portfolioSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
    },
    category: {
      type: String
    },
    description: {
      type: String
    },
    image: {
      type: String
    },
    liveUrl: {
      type: String
    },
    githubUrl: {
      type: String
    }
  },
  { timestamps: true }
);

export default mongoose.model("Portfolio", portfolioSchema);