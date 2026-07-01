import mongoose from "mongoose";

const searchHistorySchema = new mongoose.Schema(
  {
    userId: { type: String, required: true, index: true },
    preferences: {
      budget: {
        min: Number,
        max: Number,
      },
      fuelType: [String],
      transmission: [String],
      purpose: [String],
      mileageImportance: { type: String, enum: ["Low", "Medium", "High"] },
      safetyImportance: { type: String, enum: ["Low", "Medium", "High"] },
      seats: Number,
      preferredBrands: [String],
    },
    resultCarIds: [{ type: mongoose.Schema.Types.ObjectId, ref: "Car" }],
    label: { type: String }, // human readable summary e.g. "Budget ₹8-12L, Petrol, City"
  },
  { timestamps: true }
);

searchHistorySchema.index({ userId: 1, createdAt: -1 });

const SearchHistory = mongoose.model("SearchHistory", searchHistorySchema);

export default SearchHistory;
