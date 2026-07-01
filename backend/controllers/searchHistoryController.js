import SearchHistory from "../models/SearchHistory.js";
import asyncHandler from "../utils/asyncHandler.js";

// POST /search-history  (manual save, mainly used by recommend flow automatically)
export const saveSearchHistory = asyncHandler(async (req, res) => {
  const { preferences, resultCarIds, label } = req.body;

  const entry = await SearchHistory.create({
    userId: req.userId,
    preferences,
    resultCarIds,
    label,
  });

  res.status(201).json({ success: true, data: entry });
});

// GET /search-history
export const getSearchHistory = asyncHandler(async (req, res) => {
  const history = await SearchHistory.find({ userId: req.userId })
    .sort("-createdAt")
    .limit(20)
    .populate("resultCarIds");

  res.json({ success: true, data: history });
});

export default { saveSearchHistory, getSearchHistory };
