import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import compression from "compression";
import rateLimit from "express-rate-limit";

import connectDB from "./config/db.js";
import { notFound, errorHandler } from "./middleware/errorHandler.js";

import carRoutes from "./routes/carRoutes.js";
import recommendRoutes from "./routes/recommendRoutes.js";
import compareRoutes from "./routes/compareRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";
import shortlistRoutes from "./routes/shortlistRoutes.js";
import searchHistoryRoutes from "./routes/searchHistoryRoutes.js";

const app = express();
const PORT = process.env.PORT || 5050;

// --- Core middleware ---
app.use(helmet());
app.use(compression());
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN?.split(",") || "*",
    credentials: true,
  })
);
app.use(express.json({ limit: "1mb" }));
app.use(morgan(process.env.NODE_ENV === "production" ? "combined" : "dev"));

// Basic rate limiting, most important on the AI-backed endpoints
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
});
app.use("/api", apiLimiter);

// --- Health check ---
app.get("/health", (req, res) => {
  res.json({ success: true, message: "CarFinder API is running", time: new Date().toISOString() });
});

// --- Routes ---
app.use("/api/cars", carRoutes);
app.use("/api/recommend", recommendRoutes);
app.use("/api/compare", compareRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/shortlist", shortlistRoutes);
app.use("/api/search-history", searchHistoryRoutes);

// --- 404 + error handling ---
app.use(notFound);
app.use(errorHandler);

const start = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`CarFinder API listening on port ${PORT}`);
    });
  } catch (err) {
    console.error("Failed to start server:", err.message);
    process.exit(1);
  }
};

start();

export default app;
