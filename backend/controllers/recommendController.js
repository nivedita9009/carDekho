import Car from "../models/Car.js";
import SearchHistory from "../models/SearchHistory.js";
import { rankCars } from "../services/scoringService.js";
import { explainRecommendation } from "../services/aiService.js";
import asyncHandler from "../utils/asyncHandler.js";

function buildLabel(preferences) {
  const parts = [];
  if (preferences.budget?.min || preferences.budget?.max) {
    parts.push(`₹${preferences.budget.min ?? 0}L-₹${preferences.budget.max ?? "?"}L`);
  }
  if (preferences.fuelType?.length) parts.push(preferences.fuelType.join("/"));
  if (preferences.purpose?.length) parts.push(preferences.purpose.join("/"));
  return parts.join(", ") || "General search";
}

// POST /recommend
export const recommendCars = asyncHandler(async (req, res) => {
  const preferences = req.body;

  // Pull a reasonably broad candidate pool from Mongo, then rank in memory.
  // For a 60-car dataset this is efficient; a larger catalog would move
  // this to an aggregation pipeline or a vector search.
  const candidateFilter = {};
  if (preferences.seats) {
    candidateFilter.seatingCapacity = { $gte: preferences.seats };
  }

  const cars = await Car.find(candidateFilter).lean();

  if (!cars.length) {
    return res.json({ success: true, data: [] });
  }

  const ranked = rankCars(cars, preferences, 5);

  const withExplanations = await Promise.all(
    ranked.map(async ({ car, score, breakdown }) => {
      const explanation = await explainRecommendation(car, preferences, breakdown);
      return {
        car,
        score,
        breakdown,
        explanation,
      };
    })
  );

  // Persist to search history if a userId was supplied (optional header)
  const userId = req.headers["x-user-id"];
  if (userId) {
    await SearchHistory.create({
      userId,
      preferences,
      resultCarIds: withExplanations.map((r) => r.car._id),
      label: buildLabel(preferences),
    });
  }

  res.json({ success: true, data: withExplanations });
});

export default { recommendCars };
