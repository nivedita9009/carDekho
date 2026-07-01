import { Router } from "express";
import { body } from "express-validator";
import { compareCars } from "../controllers/compareController.js";
import { validate } from "../middleware/validate.js";

const router = Router();

router.post(
  "/",
  [body("carIds").isArray({ min: 2, max: 3 })],
  validate,
  compareCars
);

export default router;
