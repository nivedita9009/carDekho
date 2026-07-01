import { Router } from "express";
import { body } from "express-validator";
import { recommendCars } from "../controllers/recommendController.js";
import { validate } from "../middleware/validate.js";

const router = Router();

router.post(
  "/",
  [
    body("budget").optional().isObject(),
    body("fuelType").optional().isArray(),
    body("transmission").optional().isArray(),
    body("purpose").optional().isArray(),
    body("mileageImportance").optional().isIn(["Low", "Medium", "High"]),
    body("safetyImportance").optional().isIn(["Low", "Medium", "High"]),
    body("seats").optional().isInt({ min: 4, max: 8 }),
    body("preferredBrands").optional().isArray(),
  ],
  validate,
  recommendCars
);

export default router;
