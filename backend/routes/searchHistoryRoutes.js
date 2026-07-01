import { Router } from "express";
import { body } from "express-validator";
import {
  saveSearchHistory,
  getSearchHistory,
} from "../controllers/searchHistoryController.js";
import { validate } from "../middleware/validate.js";
import { identifyUser } from "../middleware/identifyUser.js";

const router = Router();

router.use(identifyUser);

router.post(
  "/",
  [body("preferences").isObject()],
  validate,
  saveSearchHistory
);
router.get("/", getSearchHistory);

export default router;
