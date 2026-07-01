import Car from "../models/Car.js";
import ApiError from "../utils/ApiError.js";
import asyncHandler from "../utils/asyncHandler.js";

// GET /cars?make=&fuelType=&transmission=&minPrice=&maxPrice=&minSafety=&minMileage=&seats=&page=&limit=
export const getCars = asyncHandler(async (req, res) => {
  const {
    make,
    fuelType,
    transmission,
    minPrice,
    maxPrice,
    minSafety,
    minMileage,
    seats,
    search,
    page = 1,
    limit = 20,
    sort = "-avgRating",
  } = req.query;

  const filter = {};

  if (make) filter.make = { $in: make.split(",") };
  if (fuelType) filter.fuelType = { $in: fuelType.split(",") };
  if (transmission) filter.transmission = { $in: transmission.split(",") };
  if (seats) filter.seatingCapacity = Number(seats);
  if (minSafety) filter.safetyRating = { $gte: Number(minSafety) };
  if (minMileage) filter.mileage = { $gte: Number(minMileage) };

  if (minPrice || maxPrice) {
    filter["price.min"] = {};
    if (maxPrice) filter["price.min"].$lte = Number(maxPrice);
    if (minPrice) filter["price.max"] = { $gte: Number(minPrice) };
  }

  if (search) {
    filter.$or = [
      { make: { $regex: search, $options: "i" } },
      { model: { $regex: search, $options: "i" } },
      { variant: { $regex: search, $options: "i" } },
    ];
  }

  const pageNum = Math.max(1, Number(page));
  const limitNum = Math.min(50, Math.max(1, Number(limit)));

  const [cars, total] = await Promise.all([
    Car.find(filter)
      .sort(sort)
      .skip((pageNum - 1) * limitNum)
      .limit(limitNum),
    Car.countDocuments(filter),
  ]);

  res.json({
    success: true,
    data: cars,
    pagination: {
      page: pageNum,
      limit: limitNum,
      total,
      totalPages: Math.ceil(total / limitNum),
    },
  });
});

// GET /cars/:id
export const getCarById = asyncHandler(async (req, res) => {
  const car = await Car.findById(req.params.id);

  if (!car) throw new ApiError(404, "Car not found");

  const similarCars = await Car.find({
    _id: { $ne: car._id },
    bodyType: car.bodyType,
    "price.min": { $gte: car.price.min - 3 },
    "price.max": { $lte: car.price.max + 3 },
  }).limit(4);

  res.json({ success: true, data: { car, similarCars } });
});

// GET /cars/meta/filters - distinct values for building filter UI
export const getFilterMeta = asyncHandler(async (req, res) => {
  const [makes, fuelTypes, priceAgg] = await Promise.all([
    Car.distinct("make"),
    Car.distinct("fuelType"),
    Car.aggregate([
      {
        $group: {
          _id: null,
          minPrice: { $min: "$price.min" },
          maxPrice: { $max: "$price.max" },
        },
      },
    ]),
  ]);

  res.json({
    success: true,
    data: {
      makes: makes.sort(),
      fuelTypes,
      transmissions: ["Manual", "Automatic"],
      priceRange: priceAgg[0] || { minPrice: 3, maxPrice: 100 },
    },
  });
});

export default { getCars, getCarById, getFilterMeta };
