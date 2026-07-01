import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
  {
    author: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true },
  },
  { _id: false, timestamps: true }
);

const carSchema = new mongoose.Schema(
  {
    make: { type: String, required: true, index: true, trim: true },
    model: { type: String, required: true, trim: true },
    variant: { type: String, required: true, trim: true },

    price: {
      min: { type: Number, required: true }, // in INR lakhs
      max: { type: Number, required: true },
    },

    fuelType: {
      type: String,
      required: true,
      enum: ["Petrol", "Diesel", "Hybrid", "Electric", "CNG"],
      index: true,
    },
    transmission: {
      type: String,
      required: true,
      enum: ["Manual", "Automatic"],
    },

    mileage: { type: Number, required: true }, // km/l (or km/charge-equivalent for EV)
    mileageUnit: { type: String, default: "km/l" },

    engine: {
      displacement: { type: String }, // e.g. "1197 cc"
      power: { type: String }, // e.g. "88 bhp"
      torque: { type: String }, // e.g. "113 Nm"
    },

    safetyRating: { type: Number, required: true, min: 0, max: 5 },
    seatingCapacity: { type: Number, required: true, enum: [4, 5, 6, 7, 8] },

    bodyType: {
      type: String,
      enum: ["Hatchback", "Sedan", "SUV", "MUV", "Coupe"],
      required: true,
    },

    purposeTags: {
      // used for purpose-match scoring
      type: [String],
      enum: ["City", "Highway", "Family", "Adventure", "Daily Commute"],
      default: [],
    },

    features: { type: [String], default: [] },

    pros: { type: [String], default: [] },
    cons: { type: [String], default: [] },

    reviews: { type: [reviewSchema], default: [] },
    avgRating: { type: Number, default: 0 },

    images: { type: [String], default: [] },

    launchYear: { type: Number, default: 2024 },
  },
  { timestamps: true }
);

carSchema.pre("save", function computeAvgRating(next) {
  if (this.reviews && this.reviews.length > 0) {
    const sum = this.reviews.reduce((acc, r) => acc + r.rating, 0);
    this.avgRating = Number((sum / this.reviews.length).toFixed(1));
  }
  next();
});

carSchema.index({ make: 1, model: 1 });
carSchema.index({ "price.min": 1, "price.max": 1 });

const Car = mongoose.model("Car", carSchema);

export default Car;
