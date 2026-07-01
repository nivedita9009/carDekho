import { Router } from "express";
import { body } from "express-validator";
import { chat } from "../controllers/chatController.js";
import { validate } from "../middleware/validate.js";

const router = Router();

router.post(
  "/",
  [body("message").isString().trim().isLength({ min: 1, max: 1000 })],
  validate,
  chat
);

export default router;
