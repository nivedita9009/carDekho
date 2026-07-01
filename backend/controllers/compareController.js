import Car from "../models/Car.js";
import ApiError from "../utils/ApiError.js";
import asyncHandler from "../utils/asyncHandler.js";

const NUMERIC_FIELDS = [
  { key: "price.min", label: "Starting Price", lowerIsBetter: true },
  { key: "mileage", label: "Mileage", lowerIsBetter: false },
  { key: "safetyRating", label: "Safety Rating", lowerIsBetter: false },
  { key: "avgRating", label: "User Rating", lowerIsBetter: false },
  { key: "seatingCapacity", label: "Seating Capacity", lowerIsBetter: false },
];

function getByPath(obj, path) {
  return path.split(".").reduce((acc, k) => (acc ? acc[k] : undefined), obj);
}

// POST /compare  { carIds: [id1, id2, id3] }
export const compareCars = asyncHandler(async (req, res) => {
  const { carIds } = req.body;

  if (!Array.isArray(carIds) || carIds.length < 2 || carIds.length > 3) {
    throw new ApiError(422, "Provide between 2 and 3 carIds to compare");
  }

  const cars = await Car.find({ _id: { $in: carIds } }).lean();

  if (cars.length !== carIds.length) {
    throw new ApiError(404, "One or more cars not found");
  }

  // preserve requested order
  const ordered = carIds.map((id) => cars.find((c) => String(c._id) === id));

  const highlights = {};
  NUMERIC_FIELDS.forEach(({ key, lowerIsBetter }) => {
    const values = ordered.map((c) => getByPath(c, key));
    const best = lowerIsBetter ? Math.min(...values) : Math.max(...values);
    highlights[key] = ordered.map((c) => getByPath(c, key) === best);
  });

  res.json({
    success: true,
    data: {
      cars: ordered,
      highlights,
      fields: NUMERIC_FIELDS,
    },
  });
});

export default { compareCars };
