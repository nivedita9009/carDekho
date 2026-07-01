/**
 * Weighted Recommendation Scoring Engine
 * ---------------------------------------
 * Every car in the dataset is scored 0-100 against the buyer's stated
 * preferences using a fixed weight distribution:
 *
 *   Budget Match     25%
 *   Safety           25%
 *   Mileage          20%
 *   Purpose Match    15%
 *   Reviews          10%
 *   Features          5%
 *
 * Each sub-score is normalized to a 0-1 range before applying weights,
 * so the final composite score is always comparable across cars.
 */

export const WEIGHTS = {
  budget: 0.25,
  safety: 0.25,
  mileage: 0.2,
  purpose: 0.15,
  reviews: 0.1,
  features: 0.05,
};

const PURPOSE_FEATURE_HINTS = {
  City: ["compact", "parking sensors", "automatic", "low turning radius", "sunroof"],
  Highway: ["cruise control", "abs", "highway", "turbo", "adaptive cruise"],
  Family: ["7 seater", "6 seater", "rear ac vents", "captain seats", "airbag", "isofix"],
  Adventure: ["awd", "4x4", "ground clearance", "suv", "off-road"],
  "Daily Commute": ["mileage", "cng", "hybrid", "automatic", "compact"],
};

/**
 * Score how well a car's price band matches the buyer's budget.
 * 1.0  -> car's price range fully within budget
 * 0.5  -> partial overlap
 * 0.0  -> no overlap at all
 */
function scoreBudget(car, budget) {
  if (!budget || (budget.min == null && budget.max == null)) return 0.7; // neutral if unspecified

  const bMin = budget.min ?? 0;
  const bMax = budget.max ?? Infinity;
  const cMin = car.price.min;
  const cMax = car.price.max;

  const overlapStart = Math.max(bMin, cMin);
  const overlapEnd = Math.min(bMax, cMax);
  const overlap = Math.max(0, overlapEnd - overlapStart);

  if (overlap <= 0) {
    // No overlap - score based on how far outside the budget the car is
    const distance =
      cMin > bMax ? cMin - bMax : bMin - cMax > 0 ? bMin - cMax : 0;
    // Decay: the further outside budget, the lower the score
    return Math.max(0, 0.3 - distance / 20);
  }

  const carRange = Math.max(cMax - cMin, 0.5);
  const overlapRatio = overlap / carRange;
  return Math.min(1, 0.6 + overlapRatio * 0.4);
}

function scoreSafety(car) {
  return Math.min(1, car.safetyRating / 5);
}

function scoreMileage(car, mileageImportance) {
  // Normalize against a realistic dataset ceiling (~28 km/l for petrol
  // hatchbacks, EVs expressed in km-equivalent are pre-normalized upstream)
  const ceiling = 28;
  const base = Math.min(1, car.mileage / ceiling);

  const importanceMultiplier =
    mileageImportance === "High" ? 1 : mileageImportance === "Medium" ? 0.85 : 0.6;

  return Math.min(1, base * importanceMultiplier + (1 - importanceMultiplier) * 0.5);
}

function scorePurpose(car, purposes = []) {
  if (!purposes || purposes.length === 0) return 0.6;

  let matched = 0;
  purposes.forEach((p) => {
    if (car.purposeTags?.includes(p)) {
      matched += 1;
      return;
    }
    const hints = PURPOSE_FEATURE_HINTS[p] || [];
    const featureText = (car.features || []).join(" ").toLowerCase();
    if (hints.some((h) => featureText.includes(h))) {
      matched += 0.5;
    }
  });

  return Math.min(1, matched / purposes.length);
}

function scoreReviews(car) {
  if (!car.avgRating) return 0.5;
  return Math.min(1, car.avgRating / 5);
}

function scoreFeatures(car) {
  const count = car.features?.length || 0;
  // 12+ features is considered feature-rich for this dataset
  return Math.min(1, count / 12);
}

/**
 * Applies a soft filter penalty for hard constraints (fuel, transmission,
 * seats) rather than excluding cars outright, so users still see the
 * closest alternatives when nothing matches perfectly.
 */
function applyHardConstraints(car, preferences) {
  let penalty = 1;

  if (preferences.fuelType?.length && !preferences.fuelType.includes(car.fuelType)) {
    penalty *= 0.55;
  }

  if (
    preferences.transmission?.length &&
    !preferences.transmission.includes(car.transmission)
  ) {
    penalty *= 0.75;
  }

  if (preferences.seats && car.seatingCapacity < preferences.seats) {
    penalty *= 0.4;
  }

  if (
    preferences.preferredBrands?.length &&
    !preferences.preferredBrands
      .map((b) => b.toLowerCase())
      .includes(car.make.toLowerCase())
  ) {
    penalty *= 0.85;
  }

  return penalty;
}

export function scoreCar(car, preferences) {
  const budgetScore = scoreBudget(car, preferences.budget);
  const safetyScore = scoreSafety(car);
  const mileageScore = scoreMileage(car, preferences.mileageImportance);
  const purposeScore = scorePurpose(car, preferences.purpose);
  const reviewsScore = scoreReviews(car);
  const featuresScore = scoreFeatures(car);

  const safetyWeight =
    preferences.safetyImportance === "High"
      ? WEIGHTS.safety * 1.2
      : preferences.safetyImportance === "Low"
      ? WEIGHTS.safety * 0.7
      : WEIGHTS.safety;

  const raw =
    budgetScore * WEIGHTS.budget +
    safetyScore * safetyWeight +
    mileageScore * WEIGHTS.mileage +
    purposeScore * WEIGHTS.purpose +
    reviewsScore * WEIGHTS.reviews +
    featuresScore * WEIGHTS.features;

  const constraintPenalty = applyHardConstraints(car, preferences);
  const finalScore = Math.max(0, Math.min(1, raw * constraintPenalty));

  return {
    score: Number((finalScore * 100).toFixed(1)),
    breakdown: {
      budget: Number((budgetScore * 100).toFixed(0)),
      safety: Number((safetyScore * 100).toFixed(0)),
      mileage: Number((mileageScore * 100).toFixed(0)),
      purpose: Number((purposeScore * 100).toFixed(0)),
      reviews: Number((reviewsScore * 100).toFixed(0)),
      features: Number((featuresScore * 100).toFixed(0)),
    },
  };
}

export function rankCars(cars, preferences, topN = 5) {
  const scored = cars.map((car) => {
    const { score, breakdown } = scoreCar(car, preferences);
    return { car, score, breakdown };
  });

  scored.sort((a, b) => b.score - a.score);

  return scored.slice(0, topN);
}

export default { scoreCar, rankCars, WEIGHTS };
