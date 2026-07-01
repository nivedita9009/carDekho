import "dotenv/config";
import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Car from "../models/Car.js";
import { CARS_DATA } from "./carsData.js";

async function run() {
  try {
    await connectDB();

    console.log(`Seeding ${CARS_DATA.length} cars...`);

    await Car.deleteMany({});
    const inserted = await Car.insertMany(CARS_DATA);

    console.log(`Successfully inserted ${inserted.length} cars.`);
  } catch (err) {
    console.error("Seed failed:", err);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
    process.exit();
  }
}

run();
