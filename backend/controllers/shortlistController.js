import SavedCar from "../models/SavedCar.js";
import ApiError from "../utils/ApiError.js";
import asyncHandler from "../utils/asyncHandler.js";

// POST /shortlist  { carId, note? }
export const addToShortlist = asyncHandler(async (req, res) => {
  const { carId, note } = req.body;

  const existing = await SavedCar.findOne({ userId: req.userId, car: carId });
  if (existing) {
    return res.json({ success: true, data: existing, message: "Already shortlisted" });
  }

  const saved = await SavedCar.create({ userId: req.userId, car: carId, note });
  const populated = await saved.populate("car");

  res.status(201).json({ success: true, data: populated });
});

// GET /shortlist
export const getShortlist = asyncHandler(async (req, res) => {
  const items = await SavedCar.find({ userId: req.userId })
    .populate("car")
    .sort("-createdAt");

  res.json({ success: true, data: items });
});

// DELETE /shortlist/:id  (id = SavedCar document id)
export const removeFromShortlist = asyncHandler(async (req, res) => {
  const deleted = await SavedCar.findOneAndDelete({
    _id: req.params.id,
    userId: req.userId,
  });

  if (!deleted) throw new ApiError(404, "Shortlist entry not found");

  res.json({ success: true, data: deleted });
});

export default { addToShortlist, getShortlist, removeFromShortlist };
