import Car from "../models/Car.js";
import { rankCars } from "../services/scoringService.js";
import { chatReply } from "../services/aiService.js";
import asyncHandler from "../utils/asyncHandler.js";

// Very small heuristic to pull rough preference signals out of free text,
// so the chatbot can ground its answer in real dataset candidates instead
// of only relying on the LLM's own (unverified) car knowledge.
function extractPreferencesFromText(text) {
  const lower = text.toLowerCase();
  const preferences = { budget: {}, fuelType: [], purpose: [] };

  const budgetMatch = lower.match(/(\d+)\s*(?:-|to)\s*(\d+)\s*l/);
  if (budgetMatch) {
    preferences.budget.min = Number(budgetMatch[1]);
    preferences.budget.max = Number(budgetMatch[2]);
  }

  ["petrol", "diesel", "hybrid", "electric", "cng"].forEach((f) => {
    if (lower.includes(f)) preferences.fuelType.push(f[0].toUpperCase() + f.slice(1));
  });

  if (lower.includes("family")) preferences.purpose.push("Family");
  if (lower.includes("city")) preferences.purpose.push("City");
  if (lower.includes("highway") || lower.includes("long trip")) preferences.purpose.push("Highway");
  if (lower.includes("daily") || lower.includes("commute")) preferences.purpose.push("Daily Commute");
  if (lower.includes("off-road") || lower.includes("adventure")) preferences.purpose.push("Adventure");

  if (lower.includes("mileage") || lower.includes("efficient") || lower.includes("40 km")) {
    preferences.mileageImportance = "High";
  }
  if (lower.includes("safe") || lower.includes("safety")) {
    preferences.safetyImportance = "High";
  }

  const seatsMatch = lower.match(/(\d)\s*seat/);
  if (seatsMatch) preferences.seats = Number(seatsMatch[1]);

  return preferences;
}

// POST /chat  { message, history: [{role, content}] }
export const chat = asyncHandler(async (req, res) => {
  const { message, history = [] } = req.body;

  const preferences = extractPreferencesFromText(message);
  const cars = await Car.find({}).lean();
  const ranked = rankCars(cars, preferences, 5);
  const candidateCars = ranked.map((r) => r.car);

  const result = await chatReply({ message, history, candidateCars });

  res.json({
    success: true,
    data: {
      reply: result.reply,
      recommendedCars: candidateCars.slice(0, 3),
      inferredPreferences: preferences,
    },
  });
});

export default { chat };
