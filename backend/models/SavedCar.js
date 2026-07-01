import mongoose from "mongoose";

const savedCarSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true, index: true },
    car: { type: mongoose.Schema.Types.ObjectId, ref: "Car", required: true },
    note: { type: String, default: "" },
  },
  { timestamps: true }
);

savedCarSchema.index({ userId: 1, car: 1 }, { unique: true });

const SavedCar = mongoose.model("SavedCar", savedCarSchema);

export default SavedCar;
