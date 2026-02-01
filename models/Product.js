import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    category: {
      type: String,
      enum: ["fruits", "vegetables", "exotic", "dehydrated"],
      required: true,
    },
    description: { type: String },
    image: { type: String },
    origin: { type: String },
    available: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model("Product", productSchema);