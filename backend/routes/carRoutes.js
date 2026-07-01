import { Router } from "express";
import { query } from "express-validator";
import { getCars, getCarById, getFilterMeta } from "../controllers/carController.js";
import { validate } from "../middleware/validate.js";

const router = Router();

router.get(
  "/meta/filters",
  getFilterMeta
);

router.get(
  "/",
  [
    query("page").optional().isInt({ min: 1 }),
    query("limit").optional().isInt({ min: 1, max: 50 }),
  ],
  validate,
  getCars
);

router.get("/:id", getCarById);

export default router;
